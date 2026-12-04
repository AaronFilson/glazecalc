// Removes trial ("guest") accounts once they expire, with everything saved in
// them. It runs inside the server process (there is one): at start, then hourly.
import type { Types } from 'mongoose';
import User from '../models/user.ts';
import { deleteExpiredTrialUser, deleteIdleEmptyTrialUser, finalizeSweptTrials } from './account_data.ts';
import * as log from './log.ts';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
// A 14-day trial with zero saved records, shelf items, prices or preferences after 24h is a bounce visit.
const IDLE_EMPTY_REMAINING_MS = 13 * DAY;
// Per run; any more wait for the next run.
const BATCH = 500;
// Minimum pause between on-demand sweeps that found nothing to evict, avoiding DB stampedes at cap.
const EMPTY_SWEEP_COOLDOWN_MS = 60 * 1000;

let inFlightSweep: Promise<number> | null = null;
let lastEmptySweepAt = 0;

/** Deletes trials that expired by `now` (and untouched 0-record trials older than 24h); resolves with how many. */
export const sweepExpiredGuests = async (now = new Date()): Promise<number> => {
  const idleExpiresBy = new Date(now.getTime() + IDLE_EMPTY_REMAINING_MS);
  const query = User.find({
    guest: true,
    $or: [
      { expiresAt: { $lte: now } },
      {
        expiresAt: { $lte: idleExpiresBy },
        trialCounts: { $exists: false },
        'shelf.0': { $exists: false },
        'prices.0': { $exists: false },
        preferences: { $exists: false }
      }
    ]
  }).select('_id expiresAt');
  const sorted = typeof query.sort === 'function' ? query.sort({ expiresAt: 1 }) : query;
  const candidates = await sorted.limit(BATCH).lean();
  // Each is checked again as it goes: one may have been claimed or written to since.
  const removedIds: Types.ObjectId[] = [];
  for (const row of candidates) {
    const expired = !row.expiresAt || row.expiresAt <= now;
    const deleted = expired
      ? await deleteExpiredTrialUser(row._id, now)
      : await deleteIdleEmptyTrialUser(row._id, idleExpiresBy);
    if (deleted) removedIds.push(row._id);
  }
  await finalizeSweptTrials(removedIds);
  return removedIds.length;
};

/** Single-flight, cooldown-guarded sweep used when `POST /api/guest` hits `GUEST_MAX_ACTIVE`. */
export const sweepExpiredGuestsOnDemand = (now = new Date()): Promise<number> => {
  if (inFlightSweep) return inFlightSweep;
  if (lastEmptySweepAt > 0 && now.getTime() - lastEmptySweepAt < EMPTY_SWEEP_COOLDOWN_MS) {
    return Promise.resolve(0);
  }
  inFlightSweep = sweepExpiredGuests(now)
    .then((removed) => {
      lastEmptySweepAt = removed === 0 ? now.getTime() : 0;
      return removed;
    })
    .finally(() => {
      inFlightSweep = null;
    });
  return inFlightSweep;
};

/** Resets on-demand sweep cooldown state (for tests). */
export const resetSweepCooldown = (): void => {
  lastEmptySweepAt = 0;
};

/** Sweeps now and every `every` ms (an hour); the timer does not keep the process alive. */
export const start = (
  every = HOUR,
  sweep: () => Promise<number> = () => sweepExpiredGuests()
): ReturnType<typeof setInterval> => {
  const run = () =>
    sweep().then(
      (count) => count && log.info('Removed expired trials', { count }),
      (err: unknown) => log.error('Could not remove expired trials', { err })
    );
  void run();
  return setInterval(run, every).unref();
};
