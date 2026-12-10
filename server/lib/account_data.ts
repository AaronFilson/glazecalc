// Removes an account with everything saved in it: for "Delete my account",
// "Discard trial", and the sweeper that removes expired trials. Each removal is
// written to the deletion log first (models/deletion.ts), so that a restored
// backup can be put right: reapplyDeletions removes those accounts again.
import type { Types } from 'mongoose';
import AccessToken from '../models/access_token.ts';
import { deleteGrantRecords } from '../oauth/adapter.ts';
import Activity from '../models/activity.ts';
import Additive from '../models/additive.ts';
import Advice from '../models/advice.ts';
import AuthChallenge from '../models/auth_challenge.ts';
import Clay from '../models/clay.ts';
import Deletion from '../models/deletion.ts';
import Firing from '../models/firing.ts';
import ImportRun from '../models/import_run.ts';
import Material from '../models/material.ts';
import Note from '../models/note.ts';
import OAuthLogin from '../models/oauth_login.ts';
import EmailToken from '../models/email_token.ts';
import Idempotency from '../models/idempotency.ts';
import PasswordReset from '../models/password_reset.ts';
import PendingChange from '../models/pending_change.ts';
import PendingSignIn from '../models/pending_sign_in.ts';
import Recipe from '../models/recipe.ts';
import RecordVersion from '../models/record_version.ts';
import ShareLink from '../models/share_link.ts';
import Trash from '../models/trash.ts';
import User, { SHELF_MOST, type Preferences, type UserFields } from '../models/user.ts';
import regions from '../../lib/regions/index.js';
import { accountRecords, type RecordModel } from './guest_limits.ts';
import * as shelves from './shelf.ts';

type Id = string | Types.ObjectId;
const PRICES_MOST = 1000;

/** What is left to know of an account once it is deleted: where to confirm it, and in which language. */
export interface DeletedAccount {
  email: string;
  guest?: boolean;
  emailUnverified?: boolean;
  preferences?: { language?: string };
}

// Collections whose records belong to a user (ownedBy) and go when the account does.
export const OWNED_KINDS: Record<string, RecordModel> = {
  additives: Additive,
  advice: Advice,
  clays: Clay,
  firing: Firing,
  materials: Material,
  notes: Note,
  recipes: Recipe,
  trash: Trash
};
/**
 * Also the user's (ownedBy), but not records they keep: the earlier versions
 * of their records, the activity log, the recipes' share links and the
 * imports that can still be undone (models/import_run.ts). They go,
 * and move from a trial, with the account. Access tokens are the account's
 * by userId; a trial has none, nor any share link.
 */
const OWNED_HISTORY: RecordModel[] = [RecordVersion, Activity, ShareLink, ImportRun];
const OWNED_MODELS: RecordModel[] = [...Object.values(OWNED_KINDS), ...OWNED_HISTORY];
// Accounts removed at a time when the log is re-applied.
const BATCH = 500;

/**
 * The currency an account's prices are in, as far as the server can tell: the
 * one chosen, or the region's; '' when neither is set, and the browser's
 * format decides (lib/regions currencyFor).
 */
const currencyOf = (user: Pick<UserFields, 'preferences'> | null): string =>
  user?.preferences?.currency || regions.regionFor(user?.preferences?.region)?.currency || '';

/**
 * A trial's prices, shelf and preferences join the account's:
 * - prices for materials the account has no price for, when both are in the same
 *   currency (prices are never converted, and mixed currencies would make every
 *   cost wrong; an account with no prices and no chosen currency or region takes
 *   the trial's currency with them, otherwise the trial's prices are skipped);
 * - shelf keys the account does not already have, up to SHELF_MOST;
 * - preferences the trial chose where the account has none set yet (excluding
 *   currency and region when the account already keeps prices in another currency).
 * Resolves with how many trial prices were not copied for being in another currency.
 */
const mergeTrialUserFields = async (trialId: Id, accountId: Id): Promise<number> => {
  const fields = { prices: 1, shelf: 1, preferences: 1 };
  const [trial, account] = await Promise.all([
    User.findById(trialId, fields).lean(),
    User.findById(accountId, fields).lean()
  ]);
  if (!trial || !account) return 0;

  let pricesSkipped = 0;
  let addedPrices: Array<{ key: string; perKg: number }> = [];
  const setFields: Record<string, unknown> = {};
  const trialCurrency = currencyOf(trial);
  const accountCurrency = currencyOf(account);
  let currencyConflict = Boolean(
    (account.prices?.length || accountCurrency) && trialCurrency && trialCurrency !== accountCurrency
  );

  if (trial.prices?.length) {
    const adopts = !account.prices?.length && accountCurrency === '' && trialCurrency !== '';
    if (!adopts && trialCurrency !== accountCurrency) {
      pricesSkipped = trial.prices.length;
      currencyConflict = true;
    } else {
      const priced = new Set((account.prices ?? []).map((price) => price.key));
      const priceRoom = Math.max(0, PRICES_MOST - (account.prices?.length ?? 0));
      addedPrices = trial.prices
        .filter((price) => !priced.has(price.key))
        .slice(0, priceRoom)
        .map(({ key, perKg }) => ({ key, perKg }));
      if (adopts) setFields['preferences.currency'] = trialCurrency;
    }
  }

  let addedShelf: string[] = [];
  if (trial.shelf?.length) {
    const currentShelf = account.shelf ?? [];
    const onShelf = new Set(currentShelf);
    const room = Math.max(0, SHELF_MOST - currentShelf.length);
    addedShelf = trial.shelf.filter((key) => !onShelf.has(key)).slice(0, room);
  }

  let prefsCopied = false;
  if (trial.preferences) {
    const currentPrefs = (account.preferences ?? {}) as Partial<Preferences>;
    for (const [key, value] of Object.entries(trial.preferences) as Array<[keyof Preferences, string | undefined]>) {
      if (value === undefined || value === '') continue;
      if (currencyConflict && (key === 'currency' || key === 'region')) continue;
      const existing = currentPrefs[key];
      if ((existing === undefined || existing === '') && !(`preferences.${key}` in setFields)) {
        setFields[`preferences.${key}`] = value;
        prefsCopied = true;
      }
    }
  }
  if ('preferences.currency' in setFields) prefsCopied = true;

  if (addedShelf.length) {
    await shelves.addKeys(String(accountId), addedShelf);
  }
  if (addedPrices.length || Object.keys(setFields).length) {
    await User.updateOne(
      { _id: accountId },
      {
        ...(addedPrices.length && { $push: { prices: { $each: addedPrices } } }),
        ...(Object.keys(setFields).length && { $set: setFields }),
        ...((prefsCopied || addedPrices.length > 0) && {
          $inc: {
            ...(prefsCopied && { prefsRev: 1 }),
            ...(addedPrices.length > 0 && { pricesRev: 1 })
          }
        })
      }
    );
  }
  return pricesSkipped;
};

/**
 * Moves a trial's records, shelf, preferences and compatible prices into an
 * account and removes the trial; resolves with how many records moved and how
 * many of the trial's prices were not copied (another currency).
 */
export const mergeTrial = async (trialId: Id, accountId: Id): Promise<{ records: number; pricesSkipped: number }> => {
  const move = (Model: RecordModel) =>
    Model.updateMany({ ownedBy: String(trialId) }, { $set: { ownedBy: String(accountId) } });
  const [records, , pricesSkipped] = await Promise.all([
    Promise.all(Object.values(OWNED_KINDS).map(move)),
    Promise.all(OWNED_HISTORY.map(move)),
    mergeTrialUserFields(trialId, accountId)
  ]);
  await deleteAccount(trialId);
  return { records: records.reduce((count, result) => count + result.modifiedCount, 0), pricesSkipped };
};

/** Removes the records of these users; resolves with how many. */
const deleteRecords = async (ids: string[]): Promise<number> => {
  // Connected apps' grants, with their codes and tokens, in the authorization server (server/oauth/adapter.ts):
  // first, while their rows still say which they are.
  const grants = await AccessToken.find(
    { userId: { $in: ids }, kind: 'oauth', grantId: { $type: 'string' } },
    { grantId: 1 }
  ).lean();
  await deleteGrantRecords(grants.map((row) => row.grantId!));
  const results = await Promise.all([
    ...OWNED_MODELS.map((Model) => Model.deleteMany({ ownedBy: { $in: ids } })),
    PasswordReset.deleteMany({ userId: { $in: ids } }),
    EmailToken.deleteMany({ userId: { $in: ids } }),
    // Two-step sign-in in progress; the factors themselves are in the User document.
    AuthChallenge.deleteMany({ userId: { $in: ids } }),
    PendingSignIn.deleteMany({ userId: { $in: ids } }),
    // Changes waiting for approval (docs/adr/0025), which may hold a note's text.
    PendingChange.deleteMany({ userId: { $in: ids } }),
    // Provider sign-ins under way; the linked providers themselves are in the User document.
    OAuthLogin.deleteMany({ $or: [{ userId: { $in: ids } }, { linkUserId: { $in: ids } }] }),
    // Personal access tokens and OAuth grants.
    AccessToken.deleteMany({ userId: { $in: ids } }),
    // The answers kept for the offline outbox's repeated writes (models/idempotency.ts), which may hold a
    // record's content: they would otherwise stay up to 7 days after the account.
    Idempotency.deleteMany({ ownedBy: { $in: ids } })
  ]);
  return results.reduce((count, result) => count + result.deletedCount, 0);
};

/**
 * Removes these accounts with their records: the one way an account is deleted,
 * when it is asked for and when the log is re-applied. The records go first, so
 * if one delete fails the account is still there and a retry finishes the job;
 * nothing is left without an owner.
 */
const removeAccounts = async (ids: string[]): Promise<{ accounts: number; records: number }> => {
  const records = await deleteRecords(ids);
  const accounts = (await User.deleteMany({ _id: { $in: ids } })).deletedCount;
  return { accounts, records };
};

/** Resolves with the account it deleted, or null if there was none. */
export const deleteAccount = async (userId: Id): Promise<DeletedAccount | null> => {
  const id = String(userId);
  const user = await User.findById(id)
    .select({ email: 1, guest: 1, emailUnverified: 1, 'preferences.language': 1 })
    .lean();
  if (!user) return null;
  // Logged before anything goes: an account logged but not yet deleted is
  // deleted when the log is re-applied, but one deleted and not logged would
  // come back with a backup.
  await Deletion.create({ userId: user._id });
  await removeAccounts([id]);
  return user;
};

/**
 * Deletes a trial that ran out by `now`, with its records; resolves with
 * whether it did. Here the trial goes first, in the same step that checks it
 * is still a trial, so one claimed a moment ago (an account now, with its
 * records) is never deleted. If removing the records then fails, they are left
 * with no owner, where no one sees them: better than losing an account.
 */
/** Logs and removes all records belonging to trial users already atomically removed from `User`. */
export const finalizeSweptTrials = async (ids: Id[]): Promise<void> => {
  if (!ids.length) return;
  await Deletion.insertMany(ids.map((userId) => ({ userId })));
  await deleteRecords(ids.map(String));
};

/** Atomically deletes an expired trial `User` row without yet sweeping its child records. */
export const deleteExpiredTrialUser = async (userId: Id, now: Date): Promise<boolean> => {
  const result = await User.deleteOne({ _id: userId, guest: true, expiresAt: { $lte: now } });
  return result.deletedCount === 1;
};

/** Atomically deletes an untouched bounce trial `User` row without yet sweeping its child records. */
export const deleteIdleEmptyTrialUser = async (userId: Id, idleExpiresBy: Date): Promise<boolean> => {
  if ((await accountRecords(String(userId), 1)) > 0) return false;
  const result = await User.deleteOne({
    _id: userId,
    guest: true,
    expiresAt: { $lte: idleExpiresBy },
    trialCounts: { $exists: false },
    'shelf.0': { $exists: false },
    'prices.0': { $exists: false },
    preferences: { $exists: false }
  });
  return result.deletedCount === 1;
};

export const deleteExpiredTrial = async (userId: Id, now: Date): Promise<boolean> => {
  if (!(await deleteExpiredTrialUser(userId, now))) return false;
  await finalizeSweptTrials([userId]);
  return true;
};

/**
 * Deletes an untouched bounce trial (created before `idleExpiresBy`, with zero
 * saved records, shelf items, prices or preferences) so traffic spikes do not
 * hold empty 14-day slots. Verified atomic against claim and new writes.
 */
export const deleteIdleEmptyTrial = async (userId: Id, idleExpiresBy: Date): Promise<boolean> => {
  if (!(await deleteIdleEmptyTrialUser(userId, idleExpiresBy))) return false;
  await finalizeSweptTrials([userId]);
  return true;
};

/**
 * Deletes again every account in the deletion log, with its records, the same
 * way they were deleted the first time: after a backup is restored, before the
 * app serves anyone. Safe to repeat. Resolves with how many accounts and
 * records were back.
 */
export const reapplyDeletions = async (): Promise<{ accounts: number; records: number }> => {
  const removed = { accounts: 0, records: 0 };
  const remove = async (ids: string[]) => {
    const { accounts, records } = await removeAccounts(ids);
    removed.accounts += accounts;
    removed.records += records;
  };
  let ids: string[] = [];
  for await (const { userId } of Deletion.find().select({ userId: 1 }).lean().cursor()) {
    ids.push(String(userId));
    if (ids.length === BATCH) {
      await remove(ids);
      ids = [];
    }
  }
  if (ids.length) await remove(ids);
  return removed;
};
