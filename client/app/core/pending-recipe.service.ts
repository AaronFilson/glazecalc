import { Injectable } from '@angular/core';
import { Recipe } from './models';

/**
 * A recipe made on another page to open on the recipe page as a new recipe,
 * not saved yet: Solve for a target's "Open as a new recipe"
 * (docs/adr/0026-target-and-solve.md). Kept in memory for the one move to the
 * recipe page, which takes it once; a reload does not bring it back.
 */
const RECOVERY_KEY = 'gcPendingRecovery';
const RECOVERY_TTL_MS = 30 * 60 * 1000;

interface StoredRecovery {
  recipe: Recipe;
  ownerEmail: string;
  at: number;
}

function readStoredRecovery(): { recipe: Recipe; ownerEmail: string } | null {
  try {
    const raw = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(RECOVERY_KEY) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredRecovery> | null;
    if (
      !parsed ||
      typeof parsed.ownerEmail !== 'string' ||
      !parsed.ownerEmail ||
      typeof parsed.at !== 'number' ||
      Date.now() - parsed.at > RECOVERY_TTL_MS ||
      !parsed.recipe ||
      typeof parsed.recipe !== 'object'
    ) {
      sessionStorage.removeItem(RECOVERY_KEY);
      return null;
    }
    return { recipe: parsed.recipe, ownerEmail: parsed.ownerEmail };
  } catch {
    return null;
  }
}

function writeStoredRecovery(entry: StoredRecovery | null): void {
  try {
    if (typeof sessionStorage === 'undefined') return;
    if (entry) sessionStorage.setItem(RECOVERY_KEY, JSON.stringify(entry));
    else sessionStorage.removeItem(RECOVERY_KEY);
  } catch {
    // Private mode or disabled storage still keeps in-memory recovery for non-redirect sign-in.
  }
}

@Injectable({ providedIn: 'root' })
export class PendingRecipeService {
  private pending: Recipe | null = null;
  private ownerEmail: string | null = null;
  /** Optional post-open action on RecipePage (e.g. 'shelf' to run Match with what I have). */
  private pendingAction: 'shelf' | null = null;

  constructor() {
    const stored = readStoredRecovery();
    if (stored) {
      this.pending = stored.recipe;
      this.ownerEmail = stored.ownerEmail;
    }
  }

  put(recipe: Recipe, options?: { ownerEmail?: string | null; action?: 'shelf' | null }): void {
    const cloned = structuredClone(recipe);
    const owner = options?.ownerEmail?.trim().toLowerCase() || null;
    this.pending = cloned;
    this.ownerEmail = owner;
    this.pendingAction = options?.action ?? null;
    writeStoredRecovery(owner ? { recipe: cloned, ownerEmail: owner, at: Date.now() } : null);
  }

  /** Whether a stashed recipe is waiting in memory without consuming it. */
  peek(): Recipe | null {
    return this.pending;
  }

  /** Whether the waiting recipe was stashed for a session that expired before saving. */
  isRecovery(): boolean {
    return this.pending !== null && this.ownerEmail !== null;
  }

  /** Clears any session-recovery draft (e.g. when starting a guest trial or signing out). */
  clearRecovery(): void {
    writeStoredRecovery(null);
    if (!this.ownerEmail) return;
    this.pending = null;
    this.ownerEmail = null;
    this.pendingAction = null;
  }

  /**
   * Clears a session-recovery draft if a different account signs in on a shared computer.
   * Normal cross-page handoffs (`ownerEmail === null`) are untouched.
   */
  verifyOwner(email: string | null | undefined): void {
    if (!this.ownerEmail) return;
    if ((email ?? '').trim().toLowerCase() !== this.ownerEmail) {
      this.clearRecovery();
    }
  }

  /** Takes any post-open action queued alongside the recipe. */
  takeAction(): 'shelf' | null {
    const action = this.pendingAction;
    this.pendingAction = null;
    return action;
  }

  /** The recipe waiting, once: null after it has been taken. */
  take(): Recipe | null {
    const recipe = this.pending;
    if (this.ownerEmail) writeStoredRecovery(null);
    this.pending = null;
    this.ownerEmail = null;
    return recipe;
  }
}
