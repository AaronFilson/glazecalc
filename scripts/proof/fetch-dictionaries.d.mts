export interface DictionaryEntry {
  tier: '1A' | '1B' | '1C';
  round?: number;
  hunspell: {
    source: 'wooorm' | 'libreoffice';
    dict: string;
    folder?: string;
    affUrl?: string;
    dicUrl?: string;
  } | null;
  languagetool: string | null;
}

export const REGISTRY_PATH: string;
export const DEFAULT_CACHE_DIR: string;
export function dictionaryUrls(entry: DictionaryEntry | undefined): { affUrl: string; dicUrl: string } | null;
export function loadRegistry(registryPath?: string): Record<string, DictionaryEntry>;
export function fetchDictionaries(options?: {
  languages?: string[];
  cacheDir?: string;
  registryPath?: string;
  force?: boolean;
  fetcher?: typeof fetch;
}): Promise<Array<{ code: string; status: 'fetched' | 'cached' | 'skipped' | 'error'; reason?: string }>>;
