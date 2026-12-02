import { TestBed } from '@angular/core/testing';
import { Material } from '../../core/models';
import { answer, httpMock, settle, skippedHeadings, testProviders, text } from '../../testing/test-providers';
import { RecipePage } from './recipe-page';

type Page = Record<string, any>;

const WHITING: Material = {
  _id: 'w',
  name: 'Whiting',
  percentmole: 'molecular',
  loi: 43.97,
  fields: [{ name: 'CaO', amount: 1 }]
};

const SILICA: Material = {
  _id: 's',
  name: 'Silica',
  percentmole: 'molecular',
  loi: 0,
  fields: [{ name: 'SiO2', amount: 1 }]
};

describe('RecipePage redesign', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: testProviders() });
  });
  afterEach(() => httpMock().verify());

  const create = async () => {
    const fixture = TestBed.createComponent(RecipePage);
    await fixture.whenStable();
    answer('/materials/getStandard', [WHITING, SILICA]);
    answer('/materials/getAll', []);
    answer('/additives/getAll', []);
    answer('/additives/getStandard', []);
    answer('/recipe/getAll', []);
    await settle(fixture);
    const page = fixture.componentInstance as unknown as Page;
    const element = fixture.nativeElement as HTMLElement;
    return { fixture, page, element };
  };

  const fillRecipe = (page: Page) => {
    page['edit'].addMaterial(WHITING);
    page['edit'].setAmount(0, '20');
    page['edit'].addMaterial(SILICA);
    page['edit'].setAmount(1, '30');
  };

  const helpTipFor = (root: HTMLElement, headingId: string): HTMLElement => {
    const heading = root.querySelector('#' + headingId);
    expect(heading, `missing #${headingId}`).not.toBeNull();
    const head = heading!.closest('.gc-section-head');
    expect(head, `missing .gc-section-head for #${headingId}`).not.toBeNull();
    const tip = head!.querySelector('gc-help-tip') as HTMLElement | null;
    expect(tip, `missing gc-help-tip for #${headingId}`).not.toBeNull();
    return tip!;
  };

  it('includes guide and cone chart links alongside import, blends, and solve in tool links', async () => {
    const { element } = await create();
    const links = [...element.querySelectorAll<HTMLAnchorElement>('.recipe-tools a')];
    const hrefs = links.map((a) => a.getAttribute('href'));

    expect(hrefs).toEqual(expect.arrayContaining(['/import', '/blends', '/solve', '/guides/making-a-glaze', '/cones']));
    for (const link of links) {
      const svg = link.querySelector('gc-icon svg.gc-icon');
      expect(svg, link.getAttribute('href') ?? '').not.toBeNull();
      expect(svg!.getAttribute('aria-hidden')).toBe('true');
      expect(link.textContent?.trim().length).toBeGreaterThan(0);
    }
  });

  it('renders decorative icons and help-tip triggers on recipe section headers', async () => {
    const { fixture, page, element } = await create();

    // Editor heading keeps its exact text (icon/help-tip sit outside #editor-heading).
    expect(text(fixture, '#editor-heading')).toBe('New recipe');
    helpTipFor(element, 'editor-heading');

    // Sections with leading decorative icons + help tips.
    for (const headingId of [
      'materials-heading',
      'additives-heading',
      'firing-heading',
      'unity-heading',
      'slurry-heading'
    ]) {
      const head = element.querySelector('#' + headingId)!.closest('.gc-section-head')!;
      const iconSvg = head.querySelector(':scope > gc-icon svg.gc-icon');
      expect(iconSvg, `missing leading gc-icon on #${headingId}`).not.toBeNull();
      expect(iconSvg!.getAttribute('aria-hidden')).toBe('true');
      expect(iconSvg!.getAttribute('focusable')).toBe('false');
      expect(iconSvg!.textContent?.trim()).toBe('');

      const tip = helpTipFor(element, headingId);
      const trigger = tip.querySelector('button.gc-help-trigger') as HTMLButtonElement | null;
      expect(trigger).not.toBeNull();
      expect(trigger!.getAttribute('aria-expanded')).toBe('false');
      expect(trigger!.getAttribute('aria-label')?.trim().length).toBeGreaterThan(0);
    }

    // With materials entered, the analysis & limits section also renders section icons & help tips.
    fillRecipe(page);
    await settle(fixture);
    for (const headingId of ['numbers-heading', 'analysis-heading']) {
      const head = element.querySelector('#' + headingId)!.closest('.gc-section-head')!;
      const iconSvg = head.querySelector(':scope > gc-icon svg.gc-icon');
      expect(iconSvg, `missing leading gc-icon on #${headingId}`).not.toBeNull();
      expect(iconSvg!.getAttribute('aria-hidden')).toBe('true');
      helpTipFor(element, headingId);
    }
    expect(skippedHeadings(fixture)).toEqual([]);
  });

  it('toggles help popovers on click, shows localized guide links, and closes on Escape', async () => {
    const { fixture, element } = await create();

    const expectedRoutes: Array<{ headingId: string; route: string; alignEnd?: boolean }> = [
      { headingId: 'editor-heading', route: '/guides/making-a-glaze' },
      { headingId: 'materials-heading', route: '/materials' },
      { headingId: 'additives-heading', route: '/guides/glazing-basics' },
      { headingId: 'firing-heading', route: '/guides/firing' },
      { headingId: 'unity-heading', route: '/guides/glazing-basics', alignEnd: true },
      { headingId: 'slurry-heading', route: '/guides/safe-mixing' }
    ];

    for (const { headingId, route, alignEnd } of expectedRoutes) {
      const tip = helpTipFor(element, headingId);
      const trigger = tip.querySelector('button.gc-help-trigger') as HTMLButtonElement;
      expect(tip.querySelector('.gc-help-popover')).toBeNull();

      trigger.click();
      await settle(fixture);

      expect(trigger.getAttribute('aria-expanded')).toBe('true');
      const popover = tip.querySelector('.gc-help-popover') as HTMLElement | null;
      expect(popover, `popover did not open for #${headingId}`).not.toBeNull();
      expect(popover!.getAttribute('role')).toBe('region');
      if (alignEnd) expect(popover!.classList.contains('align-end')).toBe(true);

      const body = popover!.querySelector('.gc-help-body');
      expect(body?.textContent?.trim().length).toBeGreaterThan(0);

      const link = popover!.querySelector('a.gc-help-link') as HTMLAnchorElement | null;
      expect(link, `missing .gc-help-link for #${headingId}`).not.toBeNull();
      expect(link!.getAttribute('href')).toBe(route);
      expect(link!.textContent?.trim().length).toBeGreaterThan(0);

      // Escape closes the popover and returns focus to the trigger.
      trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await settle(fixture);
      expect(trigger.getAttribute('aria-expanded')).toBe('false');
      expect(tip.querySelector('.gc-help-popover')).toBeNull();
      expect(document.activeElement).toBe(trigger);
    }
  });

  it('preserves help tips, icons, and core controls when switching standard -> workbench -> guided', async () => {
    const { fixture, page, element } = await create();
    fillRecipe(page);
    await settle(fixture);

    const assertCoreControlsAndPrimitives = () => {
      expect(element.querySelector('#editor-heading')).not.toBeNull();
      expect(element.querySelector('#print-draft')).not.toBeNull();
      expect(element.querySelector('#compare-draft')).not.toBeNull();
      expect(element.querySelectorAll('gc-help-tip .gc-help-trigger').length).toBeGreaterThanOrEqual(6);

      const icons = [...element.querySelectorAll('gc-icon svg.gc-icon')];
      expect(icons.length).toBeGreaterThan(0);
      for (const svg of icons) {
        expect(svg.getAttribute('aria-hidden')).toBe('true');
      }

      // Action buttons keep clean accessible labels despite decorative icons.
      expect(element.querySelector('#print-draft')?.textContent?.trim()).toBe('Print');
      expect(element.querySelector('#compare-draft')?.textContent?.trim()).toBe('Compare');
    };

    // Standard layout
    expect((element.querySelector('#layout-standard') as HTMLInputElement).checked).toBe(true);
    assertCoreControlsAndPrimitives();

    // Workbench layout
    (element.querySelector('#layout-workbench') as HTMLInputElement).click();
    await settle(fixture);
    expect(element.querySelector('.layout-workbench')).not.toBeNull();
    assertCoreControlsAndPrimitives();

    // Guided layout
    (element.querySelector('#layout-guided') as HTMLInputElement).click();
    await settle(fixture);
    expect(element.querySelector('.layout-guided')).not.toBeNull();
    assertCoreControlsAndPrimitives();

    // Help tips in guided steps still open and point to their guides.
    const editorTip = helpTipFor(element, 'editor-heading');
    (editorTip.querySelector('button.gc-help-trigger') as HTMLButtonElement).click();
    await settle(fixture);
    expect(editorTip.querySelector('.gc-help-popover a.gc-help-link')?.getAttribute('href')).toBe(
      '/guides/making-a-glaze'
    );
  });
});
