export interface HunspellDictionary {
  correct(word: string): boolean;
  suggest(word: string, max?: number): string[];
  add(word: string): void;
  stats(): { roots: number; flagMode: string };
}

export function loadDictionary(affText: string, dicText: string): HunspellDictionary;
