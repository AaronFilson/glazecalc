import { Component, ElementRef, OnDestroy, inject, input, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RichText } from '../i18n/rich-text';
import { GcIcon } from './icon';

let nextId = 0;

/**
 * Accessible inline help trigger (`?`) with hover, focus, and tap/click disclosure popover.
 * Supports rich i18n formatting via `<gc-rich>` and an optional guide link.
 */
@Component({
  selector: 'gc-help-tip',
  imports: [GcIcon, RichText, RouterLink],
  host: {
    class: 'gc-help-tip',
    '[class.is-open]': 'open()',
    '(mouseenter)': 'onEnter()',
    '(mouseleave)': 'onLeave()',
    '(focusin)': 'onEnter()',
    '(focusout)': 'onFocusOut($event)',
    '(keydown.escape)': 'onEscape($event)',
    '(document:click)': 'onDocumentClick($event)'
  },
  template: `
    <button
      #trigger
      type="button"
      class="gc-help-trigger"
      [attr.aria-label]="label()"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="panelId"
      (pointerdown)="onTriggerPointerDown()"
      (click)="toggle($event)"
    >
      <gc-icon name="help" [size]="15" />
    </button>
    @if (open()) {
      <div
        class="gc-help-popover"
        [class.align-end]="align() === 'end'"
        [id]="panelId"
        role="region"
        [attr.aria-label]="label()"
      >
        <p class="gc-help-body"><gc-rich [text]="text()" /></p>
        @if (link(); as target) {
          @if (linkLabel()) {
            <a
              class="gc-help-link"
              [routerLink]="linkPath(target)"
              [queryParams]="linkQuery(target)"
              [fragment]="linkFragment(target)"
              (click)="close()"
            >
              <gc-icon name="book" [size]="14" />
              <span>{{ linkLabel() }}</span>
            </a>
          }
        }
      </div>
    }
  `
})
export class HelpTip implements OnDestroy {
  readonly label = input.required<string>();
  readonly text = input.required<string>();
  readonly link = input<string | null>(null);
  readonly linkLabel = input<string>('');
  readonly align = input<'start' | 'end'>('start');

  protected readonly open = signal(false);
  protected readonly panelId = 'gc-help-' + nextId++;

  private readonly host: HTMLElement = inject(ElementRef).nativeElement;
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');
  private leaveTimer: ReturnType<typeof setTimeout> | undefined;
  private openedAt = 0;
  private skipNextClickToggle = false;
  // Prevents focusin from immediately re-opening when Escape returns focus to the trigger.
  private suppressFocusOpen = false;

  ngOnDestroy(): void {
    this.clearLeaveTimer();
  }

  protected onEnter(): void {
    this.clearLeaveTimer();
    if (this.suppressFocusOpen) return;
    if (!this.open()) {
      this.openedAt = Date.now();
      this.open.set(true);
    }
  }

  protected onLeave(): void {
    this.clearLeaveTimer();
    this.leaveTimer = setTimeout(() => {
      this.leaveTimer = undefined;
      this.open.set(false);
    }, 150);
  }

  protected onTriggerPointerDown(): void {
    // Pressing an unopened trigger focuses it (opening via focusin) or follows an immediate
    // pointer enter right before click; keep that click from immediately toggling it shut.
    this.skipNextClickToggle = !this.open() || Date.now() - this.openedAt < 150;
  }

  protected toggle(event: Event): void {
    event.stopPropagation();
    this.clearLeaveTimer();
    if (this.skipNextClickToggle) {
      this.skipNextClickToggle = false;
      this.open.set(true);
      return;
    }
    this.open.update((wasOpen) => !wasOpen);
  }

  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget;
    // Close only when focus moves to an element outside the widget; null relatedTarget occurs
    // when clicking non-focusable popover text or scrollbars before link navigation completes.
    if (next instanceof Node && !this.host.contains(next)) {
      this.close();
    }
  }

  protected onDocumentClick(event: Event): void {
    if (!this.open()) return;
    const target = event.target;
    if (target instanceof Node && !this.host.contains(target)) {
      this.close();
    }
  }

  protected onEscape(event: Event): void {
    if (!this.open()) return;
    event.stopPropagation();
    this.close();
    this.suppressFocusOpen = true;
    try {
      this.trigger()?.nativeElement.focus();
    } finally {
      this.suppressFocusOpen = false;
    }
  }

  protected close(): void {
    this.clearLeaveTimer();
    this.skipNextClickToggle = false;
    this.open.set(false);
  }

  protected linkPath(target: string): string {
    return target.split('#')[0]!.split('?')[0]!;
  }

  protected linkQuery(target: string): Record<string, string> | undefined {
    const query = target.split('#')[0]!.split('?')[1];
    return query === undefined ? undefined : Object.fromEntries(new URLSearchParams(query));
  }

  protected linkFragment(target: string): string | undefined {
    return target.split('#')[1];
  }

  private clearLeaveTimer(): void {
    if (this.leaveTimer !== undefined) {
      clearTimeout(this.leaveTimer);
      this.leaveTimer = undefined;
    }
  }
}
