/** What the client build and the prerendering read, relative to the checkout. */
export const SOURCES: string[];
/** Normalizes E2E_PRERENDER ('all', 'none', or sorted unique comma-separated codes). */
export function prerenderMode(raw?: string): string;
/** Why the build in `root`/dist must run again, or '' when it is up to date. */
export function staleReason(root?: string, options?: { prerender?: string }): string;
/** Records that a build which started at `started` (ms) finished. */
export function markBuilt(root: string, started: number, prerender?: string): void;
/** Runs `fn` holding the checkout's build lock, waiting for another process that holds it. */
export function withLock<T>(
  root: string,
  fn: () => T,
  options?: { waitMs?: number; onWait?: (pid: number) => void }
): T;
