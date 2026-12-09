import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ClayInfoPage } from './clay-info-page';
import { ClaysPage } from './clays-page';
import { ShrinkagePage } from './shrinkage-page';
import { STANDARD_CLAYS } from './standard-clays';
import { VitrificationPage } from './vitrification-page';
import { testProviders } from '../../testing/test-providers';

describe('Public clay pages & standalone calculators', () => {
  it('renders /clays directory with catalog entries and comparison tray', async () => {
    TestBed.configureTestingModule({ providers: testProviders() });
    const fixture = TestBed.createComponent(ClaysPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Standard clays directory');
    expect(el.querySelectorAll('.clay-dir-link').length).toBe(STANDARD_CLAYS.length);
  });

  it('renders /clays/:slug with native lang attribute and mandatory disclaimer', async () => {
    const deClay = STANDARD_CLAYS.find((c) => c.lang === 'de')!;
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        {
          provide: ActivatedRoute,
          useValue: { data: of({ clay: deClay }), snapshot: { data: { clay: deClay } } }
        }
      ]
    });
    const fixture = TestBed.createComponent(ClayInfoPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain(deClay.name);
    expect(el.querySelector('.clay-badges')?.getAttribute('lang')).toBe('de');
    expect(el.textContent).toContain('batch to batch');
  });

  it('computes wet throwing size on /shrinkage without sign-in', async () => {
    TestBed.configureTestingModule({ providers: testProviders() });
    const fixture = TestBed.createComponent(ShrinkagePage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('11.36');
  });

  it('computes boil-check absorption on /vitrification without sign-in', async () => {
    TestBed.configureTestingModule({ providers: testProviders() });
    const fixture = TestBed.createComponent(VitrificationPage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('1.40%');
  });
});
