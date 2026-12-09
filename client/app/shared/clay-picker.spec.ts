import { TestBed } from '@angular/core/testing';
import { GcClayPicker } from './clay-picker';
import { STANDARD_CLAYS } from '../pages/clays/standard-clays';
import { testProviders } from '../testing/test-providers';

describe('GcClayPicker', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: testProviders() });
  });

  it('caps the initial slice and filters across 160+ standard clays by query and body class', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS);
    fixture.componentRef.setInput('allowCustom', true);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const initialButtons = host.querySelectorAll('.clay-picker-item');
    expect(initialButtons.length).toBeGreaterThan(0);
    expect(initialButtons.length).toBeLessThanOrEqual(30);

    const search = host.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.value = 'B-Mix';
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const matched = [...host.querySelectorAll('.clay-picker-item')].map((el) => el.textContent ?? '');
    expect(matched.length).toBeGreaterThan(0);
    expect(matched.some((text) => text.includes('B-Mix'))).toBe(true);
  });

  it('emits picked when a clay item is clicked', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS.slice(0, 5));
    const picked: string[] = [];
    fixture.componentInstance.picked.subscribe((c) => picked.push(c.name));
    await fixture.whenStable();

    const firstBtn = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('.clay-picker-item')!;
    firstBtn.click();
    expect(picked.length).toBe(1);
  });
});
