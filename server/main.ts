// Starts Glazecalc: connects to MongoDB, deletes again any account a restored
// backup brought back, dates Trash entries from before the Trash, waits for the
// indexes, serves the app (app.ts) on PORT, removes expired
// trials, sends access tokens' expiry reminders, and shuts down cleanly when
// asked. Node runs this TypeScript as it is: node server/main.ts.
import type http from 'node:http';
import mongoose from 'mongoose';
import app from './app.ts';
import { reapplyDeletions } from './lib/account_data.ts';
import { dateOldTrash } from './lib/record_history.ts';
import { addMissingRevs } from './lib/record_rev_migration.ts';
import { addMissingUuids } from './lib/uuid_migration.ts';
import * as guestSweeper from './lib/guest_sweeper.ts';
import * as tokenReminders from './lib/token_reminders.ts';
import * as log from './lib/log.ts';

const PORT = process.env.PORT || 3000;
let server: http.Server | undefined;

const start = async () => {
  // Without the database there is nothing to serve: fail, and let Docker restart it.
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1/glazecalc_app_dev');
  } catch (err) {
    log.error('Could not connect to MongoDB', { err });
    process.exit(1);
  }

  // Accounts in the deletion log go again before anyone is served, in case a
  // backup was restored (deploy/restore.sh does this too, and says so). If it
  // cannot be done, nothing is served.
  try {
    const { accounts, records } = await reapplyDeletions();
    if (accounts || records) log.info('Deleted again accounts restored from a backup', { accounts, records });
  } catch (err) {
    log.error('Could not re-apply the deletion log', { err });
    process.exit(1);
  }

  // Trash entries from before the Trash was used get a date, so they expire.
  try {
    const dated = await dateOldTrash();
    if (dated) log.info('Dated old Trash entries', { count: dated });
  } catch (err) {
    log.error('Could not date old Trash entries', { err });
  }

  // Records and accounts from before revisions get a rev of 0 (a missing one reads as 0, so this can fail safely).
  try {
    const { records, accounts } = await addMissingRevs();
    if (records || accounts) log.info('Gave revisions to older records', { records, accounts });
  } catch (err) {
    log.error('Could not give revisions to older records', { err });
  }

  // Records and recipe lines from before UUIDs get one (one missing reads by its name, as before).
  try {
    const { records, recipes } = await addMissingUuids();
    if (records || recipes) log.info('Gave UUIDs to older records and recipe lines', { records, recipes });
  } catch (err) {
    log.error('Could not give UUIDs to older records', { err });
  }

  // Each model builds its indexes once connected. One that cannot be built (an
  // index changed in place: IndexOptionsConflict) would otherwise fail without
  // a word; deploy/deploy.sh rolls back on this line.
  try {
    await Promise.all(Object.values(mongoose.models).map((model) => model.init()));
  } catch (err) {
    log.error('Could not build the indexes', { err });
  }

  // Express 5 passes startup errors (such as a port in use) to this callback.
  server = app.listen(PORT, (err?: Error) => {
    if (err) {
      log.error('Could not start the server', { port: PORT, err });
      process.exit(1);
    }
    log.info('Glazecalc server up', { port: Number(PORT) });
    guestSweeper.start();
    tokenReminders.start();
  });
};
void start();

// docker stop and systemd send SIGTERM (Ctrl+C sends SIGINT): finish requests
// in progress and close the database connection inside Docker's 10s grace window.
for (const signal of ['SIGTERM', 'SIGINT'] as const) {
  process.once(signal, () => {
    log.info('Shutting down', { signal });
    const disconnect = () => void mongoose.disconnect().finally(() => process.exit(0));
    setTimeout(() => {
      server?.closeAllConnections();
      void mongoose.disconnect().finally(() => process.exit(1));
    }, 8000).unref();
    if (server) server.close(disconnect);
    else disconnect();
  });
}
