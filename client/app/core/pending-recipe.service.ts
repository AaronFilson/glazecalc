import { Injectable } from '@angular/core';
import { Recipe } from './models';

/**
 * A recipe made on another page to open on the recipe page as a new recipe,
 * not saved yet: Solve for a target's "Open as a new recipe"
 * (docs/adr/0026-target-and-solve.md). Kept in memory for the one move to the
 * recipe page, which takes it once; a reload does not bring it back.
 */
@Injectable({ providedIn: 'root' })
export class PendingRecipeService {
  private pending: Recipe | null = null;
  private ownerEmail: string | null = null;
  /** Optional post-open action on RecipePage (e.g. 'shelf' to run Match with what I have). */
  private pendingAction: 'shelf' | null = null;

  put(recipe: Recipe, options?: { ownerEmail?: string | null; action?: 'shelf' | null }): void {
    this.pending = structuredClone(recipe);
    this.ownerEmail = options?.ownerEmail?.trim().toLowerCase() || null;
    this.pendingAction = options?.action ?? null;
  }

  /** Whether a stashed recipe is waiting in memory without consuming it. */
  peek(): Recipe | null {
    return this.pending;
  }

  /** Whether the waiting recipe was stashed for a session that expired before saving. */
  isRecovery(): boolean {
    return this.pending !== null && this.ownerEmail !== null;
  }

  /**
   * Clears a session-recovery draft if a different account signs in on a shared computer.
   * Normal cross-page handoffs (`ownerEmail === null`) are untouched.
   */
  verifyOwner(email: string | null | undefined): void {
    if (!this.ownerEmail) return;
    if ((email ?? '').trim().toLowerCase() !== this.ownerEmail) {
      this.pending = null;
      this.ownerEmail = null;
      this.pendingAction = null;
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
    this.pending = null;
    this.ownerEmail = null;
    return recipe;
  }
}
