import { Injectable } from '@angular/core';
import type { Clay } from './models';

const DRAFT_KEY = 'gcPendingClay';
const DRAFT_TTL_MS = 30 * 60 * 1000;

interface StoredClayDraft {
  clay: Partial<Clay>;
  at: number;
}

function readStored(): Partial<Clay> | null {
  try {
    const raw = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(DRAFT_KEY) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredClayDraft> | null;
    if (!parsed || typeof parsed.at !== 'number' || Date.now() - parsed.at > DRAFT_TTL_MS || !parsed.clay) {
      sessionStorage.removeItem(DRAFT_KEY);
      return null;
    }
    return parsed.clay;
  } catch {
    return null;
  }
}

function writeStored(clay: Partial<Clay> | null): void {
  try {
    if (typeof sessionStorage === 'undefined') return;
    if (clay) sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ clay, at: Date.now() }));
    else sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Private browsing or blocked storage keeps the draft in memory.
  }
}

/**
 * Holds a clay draft passed from /clays, /clays/:slug, /shrinkage or /vitrification
 * into /clay (including across a 1-click trial start or sign-in redirect).
 */
@Injectable({ providedIn: 'root' })
export class PendingClayService {
  private pending: Partial<Clay> | null = readStored();

  put(clay: Partial<Clay>): void {
    const cloned = structuredClone(clay);
    this.pending = cloned;
    writeStored(cloned);
  }

  peek(): Partial<Clay> | null {
    return this.pending;
  }

  take(): Partial<Clay> | null {
    const found = this.pending;
    this.pending = null;
    writeStored(null);
    return found;
  }
}
