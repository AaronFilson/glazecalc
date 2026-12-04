export const MOVED: Readonly<Record<string, string>>;
export const GIT_PATHS: readonly string[];
/** The newest commit date (YYYY-MM-DD) of each file, from git log's output (a line "@date" before each commit's files). */
export function newestDates(log: string): Map<string, string>;
/** The earliest commit date (YYYY-MM-DD) of each file, from git log's output. */
export function oldestDates(log: string): Map<string, string>;
/** The newest date among a page's sources: a file's own, or for a folder (ending /) any file in it. */
export function newestOf(sources: string[], dates: Map<string, string>): string | undefined;
/** Parses `git blame HEAD --line-porcelain` output for an i18n root JSON file into `'titles.*'` / `'meta.*'` dates. */
export function blameKeyDates(porcelain: string): Map<string, string>;
/** Parses `git blame HEAD --line-porcelain` output for materials.ndjson into `/materials/<slug>` dates. */
export function blameMaterialDates(porcelain: string): Map<string, string>;
/** Parses `git blame HEAD --line-porcelain` output for `data/material-names.json` into `<code>:/materials/<slug>` dates. */
export function blameMaterialNameDates(porcelain: string): Map<string, string>;
/** Every page's date, keyed as lib/page-dates.js keeps them (de/guides/firing). */
export function allPageDates(
  dates: Map<string, string>,
  headDates?: Map<string, string>,
  extra?: {
    materialDates?: Map<string, string>;
    materialNameDates?: Map<string, string>;
    firstDates?: Map<string, string>;
  }
): Record<string, string>;
/** The libraries, git submodules (.gitmodules). */
export const SUBMODULES: readonly string[];
/** A submodule's changes as git log lines, each library file dated by the Glazecalc commit that moved its pointer. */
export function submoduleLog(raw: string, changed: (dir: string, from: string, to: string) => string[]): string;
