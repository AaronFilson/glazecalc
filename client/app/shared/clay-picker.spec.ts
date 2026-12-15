import { TestBed } from '@angular/core/testing';
import { LocaleService } from '../core/locale.service';
import type { Clay } from '../core/models';
import { STANDARD_CLAYS, clayBySlug } from '../pages/clays/standard-clays';
import { testProviders } from '../testing/test-providers';
import { GcClayPicker } from './clay-picker';

describe('GcClayPicker', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: testProviders() });
  });

  const typeSearch = async (fixture: ReturnType<typeof TestBed.createComponent<GcClayPicker>>, value: string) => {
    const host = fixture.nativeElement as HTMLElement;
    const search = host.querySelector<HTMLInputElement>('input[type="search"]')!;
    search.value = value;
    search.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  };

  const chipNamed = (host: HTMLElement, label: string): HTMLButtonElement => {
    const found = [...host.querySelectorAll<HTMLButtonElement>('button.chip')].find(
      (btn) => btn.textContent?.trim() === label
    );
    if (!found) throw new Error(`Missing chip: ${label}`);
    return found;
  };

  it('caps the initial slice across groups, expands all clays on "Show all", and resets windowing on search', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    const mine: Clay[] = [
      { _id: 'm1', name: 'Studio White' },
      { _id: 'm2', name: 'Studio Buff' }
    ];
    fixture.componentRef.setInput('myClays', mine);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS);
    fixture.componentRef.setInput('preferredRegion', 'de');
    fixture.componentRef.setInput('cap', 5);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('.clay-picker-item').length).toBe(5);
    const total = STANDARD_CLAYS.length + mine.length;
    expect(host.querySelector('.clay-picker-count')?.textContent).toContain(`Showing 5 of ${total} clays`);

    const showAllBtn = [...host.querySelectorAll<HTMLButtonElement>('button')].find((btn) =>
      btn.textContent?.includes(`Show all ${total} clays`)
    )!;
    expect(showAllBtn).toBeDefined();
    showAllBtn.click();
    await fixture.whenStable();

    expect(host.querySelectorAll('.clay-picker-item').length).toBe(total);
    expect(
      [...host.querySelectorAll<HTMLButtonElement>('button')].find((btn) => btn.textContent?.includes('Show all'))
    ).toBeUndefined();

    await typeSearch(fixture, 'B-Mix');
    const matched = [...host.querySelectorAll('.clay-picker-item')].map((el) => el.textContent ?? '');
    expect(matched.length).toBeGreaterThan(0);
    expect(matched.every((text) => text.includes('B-Mix'))).toBe(true);
  });

  it('groups user clays, region-matched standard clays, and other standard clays, and hides region select for single region', async () => {
    const locale = TestBed.inject(LocaleService);
    const regionSpy = vi.spyOn(locale, 'region').mockReturnValue('');

    const witgert = clayBySlug('witgert-nr-11')!;
    const pascoal = clayBySlug('pascoal-porcelana')!;
    const regionless: Clay = { name: 'Regionless Reference Clay' };
    const studioClay: Clay = { name: 'Bare Reclaim Clay' };

    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('myClays', [studioClay]);
    fixture.componentRef.setInput('standardClays', [witgert, pascoal, regionless]);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const headings = () =>
      [...host.querySelectorAll('.clay-picker-group-head')].map((el) => el.textContent?.trim() ?? '');

    // With no preferredRegion and empty LocaleService.region(), all standard clays fall into "other".
    expect(headings()).toEqual(['My clays', 'More standard clays']);
    expect(host.querySelector('select.clay-picker-region')).not.toBeNull();

    // When preferredRegion is provided, matching standard clays are prioritized under "Popular in your region".
    fixture.componentRef.setInput('preferredRegion', 'de');
    await fixture.whenStable();
    expect(headings()).toEqual(['My clays', 'Popular in your region', 'More standard clays']);

    // When LocaleService supplies the region and preferredRegion is cleared, activeRegion uses LocaleService.
    regionSpy.mockReturnValue('BR');
    fixture.componentRef.setInput('preferredRegion', null);
    await fixture.whenStable();
    expect(headings()).toEqual(['My clays', 'Popular in your region', 'More standard clays']);

    // When all standard clays belong to the active region and myClays is empty, only the region group renders,
    // and when at most one region code exists, the region dropdown is omitted.
    fixture.componentRef.setInput('myClays', []);
    fixture.componentRef.setInput('standardClays', [{ name: 'Brazil Only Clay', region: ['BR'] }]);
    await fixture.whenStable();
    expect(headings()).toEqual(['Popular in your region']);
    expect(host.querySelector('select.clay-picker-region')).toBeNull();
  });

  it("puts clays sold in the reader's region first: Britain by GB, and an EU member's clays sold across the EU", async () => {
    vi.spyOn(TestBed.inject(LocaleService), 'region').mockReturnValue('GB');
    const valentine = clayBySlug('valentine-v9a-stoneware')!;
    const witgert = clayBySlug('witgert-nr-11')!;
    const laguna = STANDARD_CLAYS.find((clay) => clay.name === 'Laguna B-Mix 5 (WC-401)')!;

    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('standardClays', [valentine, witgert, laguna]);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const group = (heading: string) =>
      [...host.querySelectorAll('.clay-picker-group')]
        .find((el) => el.querySelector('.clay-picker-group-head')?.textContent?.trim() === heading)
        ?.querySelectorAll('.clay-picker-name');
    const namesIn = (heading: string) => [...(group(heading) ?? [])].map((el) => el.textContent?.trim());

    expect(namesIn('Popular in your region')).toEqual([valentine.name]);

    // France is in the EU: Witgert is sold across it (DE, AT, CH, NL, BE and EU).
    fixture.componentRef.setInput('preferredRegion', 'fr');
    await fixture.whenStable();
    expect(namesIn('Popular in your region')).toEqual([witgert.name]);

    // The region filter finds the same clays.
    fixture.componentRef.setInput('preferredRegion', null);
    fixture.componentRef.setInput('standardClays', [...STANDARD_CLAYS]);
    fixture.componentRef.setInput('cap', 300);
    await fixture.whenStable();
    const regionSelect = host.querySelector<HTMLSelectElement>('select.clay-picker-region')!;
    expect([...regionSelect.options].map((o) => o.value)).toContain('GB');
    expect([...regionSelect.options].map((o) => o.value)).not.toContain('UK');
    regionSelect.value = 'GB';
    regionSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    const names = [...host.querySelectorAll('.clay-picker-name')].map((el) => el.textContent?.trim());
    expect(names).toContain(valentine.name);
    expect(names).not.toContain(witgert.name);
  });

  it('filters by region dropdown, bodyClass chips, cone band chips, and search fields, and renders empty state', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    const bareMine: Clay = { name: 'Unlisted Studio Mix' };
    fixture.componentRef.setInput('myClays', [bareMine]);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS);
    fixture.componentRef.setInput('cap', 300);
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const itemNames = () => [...host.querySelectorAll('.clay-picker-name')].map((el) => el.textContent?.trim() ?? '');

    // Region dropdown filter
    const regionSelect = host.querySelector<HTMLSelectElement>('select.clay-picker-region')!;
    regionSelect.value = 'DE';
    regionSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(itemNames()).toContain('Witgert Nr. 11');
    expect(itemNames()).not.toContain('Unlisted Studio Mix');
    expect(itemNames()).not.toContain('Laguna B-Mix 5 (WC-401)');

    regionSelect.value = '';
    regionSelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(itemNames()).toContain('Unlisted Studio Mix');

    // Body class chip filter: select, toggle off on repeat click, and reset via "All classes"
    const porcelainChip = chipNamed(host, 'Porcelain');
    porcelainChip.click();
    await fixture.whenStable();
    expect(porcelainChip.getAttribute('aria-pressed')).toBe('true');
    expect(itemNames()).toContain('Clayworks Southern Ice Porcelain');
    expect(itemNames()).not.toContain('Witgert Nr. 11');

    porcelainChip.click();
    await fixture.whenStable();
    expect(porcelainChip.getAttribute('aria-pressed')).toBe('false');
    expect(chipNamed(host, 'All classes').getAttribute('aria-pressed')).toBe('true');

    const stonewareChip = chipNamed(host, 'Stoneware');
    stonewareChip.click();
    await fixture.whenStable();
    expect(stonewareChip.getAttribute('aria-pressed')).toBe('true');

    chipNamed(host, 'All classes').click();
    await fixture.whenStable();
    expect(stonewareChip.getAttribute('aria-pressed')).toBe('false');

    // Cone band filter: low, mid, high, toggle off, and reset via "All cones"
    const lowChip = chipNamed(host, 'Low fire (06–02)');
    lowChip.click();
    await fixture.whenStable();
    expect(lowChip.getAttribute('aria-pressed')).toBe('true');
    expect(itemNames()).toContain('Witgert Nr. 6');
    expect(itemNames()).not.toContain('Laguna B-Mix 10 (WC-379)');

    const midChip = chipNamed(host, 'Mid fire (5–6)');
    midChip.click();
    await fixture.whenStable();
    expect(midChip.getAttribute('aria-pressed')).toBe('true');
    expect(itemNames()).toContain('Laguna B-Mix 5 (WC-401)');

    const highChip = chipNamed(host, 'High fire (9–10)');
    highChip.click();
    await fixture.whenStable();
    expect(highChip.getAttribute('aria-pressed')).toBe('true');
    expect(itemNames()).toContain('Laguna B-Mix 10 (WC-379)');

    highChip.click();
    await fixture.whenStable();
    expect(highChip.getAttribute('aria-pressed')).toBe('false');

    lowChip.click();
    await fixture.whenStable();
    chipNamed(host, 'All cones').click();
    await fixture.whenStable();
    expect(lowChip.getAttribute('aria-pressed')).toBe('false');
    expect(chipNamed(host, 'All cones').getAttribute('aria-pressed')).toBe('true');

    // Multi-field search: alias, manufacturer, color, grog, bare custom clay, and multi-token query
    await typeSearch(fixture, 'WC-401');
    expect(itemNames()).toContain('Laguna B-Mix 5 (WC-401)');

    await typeSearch(fixture, 'Arno Witgert');
    expect(itemNames()).toContain('Witgert Nr. 11');

    await typeSearch(fixture, 'chocolate brown');
    expect(itemNames()).toContain('Kentucky Mudworks Brown Bear');

    await typeSearch(fixture, '200 % Schamotte');
    expect(itemNames()).toContain('Witgert Nr. 922 Tiegelmasse');

    await typeSearch(fixture, 'Unlisted Studio');
    expect(itemNames()).toEqual(['Unlisted Studio Mix']);

    // Empty matches state
    await typeSearch(fixture, 'zzzz-nonexistent-clay-xyz');
    expect(host.querySelectorAll('.clay-picker-item').length).toBe(0);
    expect(host.textContent).toContain('No clays match these filters.');
  });

  it('highlights selected clays by selectedId or selectedUuid (including standardUuid) and emits picked', async () => {
    const witgert = clayBySlug('witgert-nr-11')!;
    const pascoal = clayBySlug('pascoal-porcelana')!;
    const linkedMine: Clay = { _id: 'mine-linked', name: 'My Witgert 11', standardUuid: witgert.uuid };
    const plainMine: Clay = { _id: 'mine-plain', name: 'House Reclaim' };

    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('myClays', [linkedMine, plainMine]);
    fixture.componentRef.setInput('standardClays', [witgert, pascoal]);
    fixture.componentRef.setInput('selectedId', 'mine-plain');

    const picked: Clay[] = [];
    fixture.componentInstance.picked.subscribe((clay) => picked.push(clay));
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    const buttonFor = (name: string) =>
      [...host.querySelectorAll<HTMLButtonElement>('.clay-picker-item')].find(
        (btn) => btn.querySelector('.clay-picker-name')?.textContent?.trim() === name
      )!;

    expect(buttonFor('House Reclaim').classList.contains('selected')).toBe(true);
    expect(buttonFor('House Reclaim').getAttribute('aria-pressed')).toBe('true');
    expect(buttonFor('My Witgert 11').classList.contains('selected')).toBe(false);
    expect(buttonFor('Witgert Nr. 11').classList.contains('selected')).toBe(false);

    fixture.componentRef.setInput('selectedId', null);
    fixture.componentRef.setInput('selectedUuid', witgert.uuid);
    await fixture.whenStable();

    expect(buttonFor('House Reclaim').classList.contains('selected')).toBe(false);
    expect(buttonFor('My Witgert 11').classList.contains('selected')).toBe(true);
    expect(buttonFor('Witgert Nr. 11').classList.contains('selected')).toBe(true);
    expect(buttonFor('Pascoal Porcelana').classList.contains('selected')).toBe(false);

    buttonFor('Witgert Nr. 11').click();
    expect(picked).toEqual([witgert]);
  });

  it('renders custom clay CTA when allowCustom is true and emits empty or trimmed query on createCustom', async () => {
    const fixture = TestBed.createComponent(GcClayPicker);
    fixture.componentRef.setInput('standardClays', STANDARD_CLAYS.slice(0, 3));
    const created: string[] = [];
    fixture.componentInstance.createCustom.subscribe((name) => created.push(name));
    await fixture.whenStable();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.clay-picker-custom')).toBeNull();

    fixture.componentRef.setInput('allowCustom', true);
    await fixture.whenStable();

    const customBtn = () => host.querySelector<HTMLButtonElement>('.clay-picker-custom button')!;
    expect(customBtn().textContent?.trim()).toBe('Add a studio or reclaim clay');
    customBtn().click();
    expect(created).toEqual(['']);

    await typeSearch(fixture, '  Studio Reclaim #4  ');
    expect(customBtn().textContent?.trim()).toBe('Add "Studio Reclaim #4" as a new studio clay');
    customBtn().click();
    expect(created).toEqual(['', 'Studio Reclaim #4']);
  });
});
