export function pageSources(page: string, code: string): string[];
export function pageHeadKeys(page: string): string[];
export function dateKey(code: string, page: string): string;
export function publishedDateKey(code: string, page: string): string;
export function pageDates(): Readonly<Record<string, string>>;
