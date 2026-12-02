import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { testProviders } from '../testing/test-providers';
import { HelpTip } from './help-tip';

@Component({
  imports: [HelpTip],
  host: { '(keydown.escape)': 'outerEscapeCount = outerEscapeCount + 1' },
  template: `
    <div>
      <gc-help-tip
        class="first-tip"
        [label]="label()"
        [text]="text()"
        [link]="link()"
        [linkLabel]="linkLabel()"
        [align]="align()"
      />
      <gc-help-tip class="second-tip" label="Second help" text="Another tip." />
      <button type="button" class="outside-btn">Outside</button>
    </div>
  `
})
class HelpTipHost {
  readonly label = signal('Si:Al ratio help');
  readonly text = signal('Silica to alumina controls matte vs glossy surface.');
  readonly link = signal<string | null>('/guides/glazing-basics');
  readonly linkLabel = signal('Read the guide');
  readonly align = signal<'start' | 'end'>('start');
  outerEscapeCount = 0;
}

describe('HelpTip', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [...testProviders(), provideRouter([{ path: '**', children: [] }])]
    })
  );

  afterEach(() => {
    vi.useRealTimers();
  });

  const create = async () => {
    const fixture = TestBed.createComponent(HelpTipHost);
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    const tipHost = root.querySelector('gc-help-tip.first-tip') as HTMLElement;
    const secondHost = root.querySelector('gc-help-tip.second-tip') as HTMLElement;
    const trigger = tipHost.querySelector('button.gc-help-trigger') as HTMLButtonElement;
    const outsideBtn = root.querySelector('button.outside-btn') as HTMLButtonElement;
    const popover = () => tipHost.querySelector<HTMLElement>('.gc-help-popover');
    const guideLink = () => tipHost.querySelector<HTMLAnchorElement>('a.gc-help-link');
    const cleanup = () => fixture.nativeElement.remove();
    return {
      fixture,
      host: fixture.componentInstance,
      root,
      tipHost,
      secondHost,
      trigger,
      outsideBtn,
      popover,
      guideLink,
      cleanup
    };
  };

  it('starts closed with accessible trigger attributes and unique panel IDs', async () => {
    const { tipHost, secondHost, trigger, popover, cleanup } = await create();
    try {
      const secondTrigger = secondHost.querySelector('button.gc-help-trigger') as HTMLButtonElement;
      expect(tipHost.classList.contains('gc-help-tip')).toBe(true);
      expect(tipHost.classList.contains('is-open')).toBe(false);
      expect(trigger.getAttribute('type')).toBe('button');
      expect(trigger.getAttribute('aria-label')).toBe('Si:Al ratio help');
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(trigger.getAttribute('aria-controls')).toMatch(/^gc-help-\d+$/);
      expect(trigger.getAttribute('aria-controls')).not.toBe(secondTrigger.getAttribute('aria-controls'));
      expect(popover()).toBeNull();
    } finally {
      cleanup();
    }
  });

  it('toggles open and closed on trigger click without closing via document click', async () => {
    const { fixture, tipHost, trigger, popover, cleanup } = await create();
    try {
      trigger.click();
      await fixture.whenStable();

      expect(tipHost.classList.contains('is-open')).toBe(true);
      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      const panel = popover()!;
      expect(panel).not.toBeNull();
      expect(panel.id).toBe(trigger.getAttribute('aria-controls'));
      expect(panel.getAttribute('role')).toBe('region');
      expect(panel.getAttribute('aria-label')).toBe('Si:Al ratio help');
      expect(panel.querySelector('.gc-help-body')?.textContent).toBe(
        'Silica to alumina controls matte vs glossy surface.'
      );

      // Clicking inside the popover body keeps it open.
      panel.querySelector<HTMLElement>('.gc-help-body')!.click();
      await fixture.whenStable();
      expect(popover()).not.toBeNull();

      // Second trigger click toggles it closed.
      trigger.click();
      await fixture.whenStable();
      expect(popover()).toBeNull();
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
    } finally {
      cleanup();
    }
  });

  it('stays open on pointerdown -> focusin -> click sequence on an unopened trigger', async () => {
    const { fixture, tipHost, trigger, popover, cleanup } = await create();
    try {
      trigger.dispatchEvent(new Event('pointerdown'));
      tipHost.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      trigger.click();
      await fixture.whenStable();
      expect(popover()).not.toBeNull();
    } finally {
      cleanup();
    }
  });

  it('opens on mouseenter, closes after leave delay, cancels close on re-enter, and cleans up on destroy', async () => {
    const { fixture, tipHost, popover, cleanup } = await create();
    vi.useFakeTimers();
    try {
      tipHost.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      expect(popover()).not.toBeNull();

      // Leaving starts a ~150ms timer; re-entering before it fires keeps the popover open.
      tipHost.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(100);
      fixture.detectChanges();
      expect(popover()).not.toBeNull();

      tipHost.dispatchEvent(new MouseEvent('mouseenter'));
      vi.advanceTimersByTime(200);
      fixture.detectChanges();
      expect(popover()).not.toBeNull();

      // Leaving without re-entering closes after the delay.
      tipHost.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(160);
      fixture.detectChanges();
      expect(popover()).toBeNull();

      // Destroying while a leave timer is pending clears the timer cleanly.
      tipHost.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      tipHost.dispatchEvent(new MouseEvent('mouseleave'));
      fixture.destroy();
      vi.advanceTimersByTime(200);
    } finally {
      cleanup();
    }
  });

  it('opens on focusin and handles focusout carefully based on relatedTarget', async () => {
    const { fixture, tipHost, trigger, outsideBtn, popover, guideLink, cleanup } = await create();
    try {
      tipHost.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      await fixture.whenStable();
      expect(popover()).not.toBeNull();

      // Moving focus to the guide link inside the popover keeps it open.
      trigger.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: guideLink()! }));
      await fixture.whenStable();
      expect(popover()).not.toBeNull();

      // Null relatedTarget (e.g., clicking non-focusable body or scrollbar) does not close it.
      trigger.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: null }));
      await fixture.whenStable();
      expect(popover()).not.toBeNull();

      // Moving focus outside the component closes it.
      trigger.dispatchEvent(new FocusEvent('focusout', { bubbles: true, relatedTarget: outsideBtn }));
      await fixture.whenStable();
      expect(popover()).toBeNull();
    } finally {
      cleanup();
    }
  });

  it('closes on Escape, stops propagation, and returns focus to trigger without re-opening', async () => {
    const { fixture, host, tipHost, trigger, popover, guideLink, cleanup } = await create();
    try {
      trigger.click();
      await fixture.whenStable();
      const linkEl = guideLink()!;
      linkEl.focus();
      expect(document.activeElement).toBe(linkEl);

      linkEl.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      await fixture.whenStable();

      expect(popover()).toBeNull();
      expect(host.outerEscapeCount).toBe(0);
      expect(document.activeElement).toBe(trigger);
      // Confirm trigger focus did not re-open the popover.
      expect(tipHost.classList.contains('is-open')).toBe(false);
    } finally {
      cleanup();
    }
  });

  it('closes on outside click', async () => {
    const { fixture, trigger, outsideBtn, popover, cleanup } = await create();
    try {
      trigger.click();
      await fixture.whenStable();
      expect(popover()).not.toBeNull();

      outsideBtn.click();
      await fixture.whenStable();
      expect(popover()).toBeNull();
    } finally {
      cleanup();
    }
  });

  it('renders optional guide link, supports fragments and align="end", and closes on link click', async () => {
    const { fixture, host, trigger, popover, guideLink, cleanup } = await create();
    try {
      host.align.set('end');
      host.link.set('/guides/glazing-basics#cones');
      trigger.click();
      await fixture.whenStable();

      const panel = popover()!;
      expect(panel.classList.contains('align-end')).toBe(true);

      const linkEl = guideLink()!;
      expect(linkEl).not.toBeNull();
      expect(linkEl.getAttribute('href')).toBe('/guides/glazing-basics#cones');
      expect(linkEl.textContent?.trim()).toBe('Read the guide');

      linkEl.click();
      await fixture.whenStable();
      expect(popover()).toBeNull();

      // Omits link when link or linkLabel is empty.
      host.link.set(null);
      trigger.click();
      await fixture.whenStable();
      expect(guideLink()).toBeNull();
    } finally {
      cleanup();
    }
  });
});
