// Removes trial ("guest") accounts once they expire, with everything saved in
// them. It runs inside the server process (there is one): at start, then hourly.
import User from '../models/user.ts';
import { deleteExpiredTrial, deleteIdleEmptyTrial } from './account_data.ts';
import * as log from './log.ts';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
// A 14-day trial with zero saved records, shelf items, prices or preferences after 24h is a bounce visit.
const IDLE_EMPTY_REMAINING_MS = 13 * DAY;
// Per run; any more wait for the next run.
const BATCH = 500;

/** Deletes trials that expired by `now` (and untouched 0-record trials older than 24h); resolves with how many. */
export const sweepExpiredGuests = async (now = new Date()): Promise<number> => {
  const idleExpiresBy = new Date(now.getTime() + IDLE_EMPTY_REMAINING_MS);
  const candidates = await User.find({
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
  })
    .select('_id expiresAt')
    .limit(BATCH)
    .lean();
  // Each is checked again as it goes: one may have been claimed or written to since.
  let removed = 0;
  for (const row of candidates) {
    const expired = !row.expiresAt || row.expiresAt <= now;
    const deleted = expired
      ? await deleteExpiredTrial(row._id, now)
      : await deleteIdleEmptyTrial(row._id, idleExpiresBy);
    if (deleted) removed++;
  }
  return removed;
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
