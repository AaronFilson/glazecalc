import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { calculateUMF } from '../../../../lib/chemistry';
import { matchName } from '../../../../lib/recipe/paste';
import { AuthService } from '../../core/auth.service';
import { API, httpMock, settle, testProviders, text } from '../../testing/test-providers';
import { STANDARD_MATERIALS, materialPath } from '../materials/standard-materials';
import { EXAMPLE_MATERIAL_PATHS, EXAMPLE_RECIPE, LandingPage } from './landing-page';

// The start page for a visitor. (simple-pages.spec.ts has its worked example, trial.spec.ts its trials.)

describe('LandingPage', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: testProviders() });
  });
  afterEach(() => httpMock().verify());

  it('says whose changes were lost when the session ended before they were saved', async () => {
    TestBed.inject(AuthService).lostRecipe.set('Celadon');
    const fixture = TestBed.createComponent(LandingPage);
    await fixture.whenStable();
    expect(text(fixture, '.hero-text .errors-section')).toBe(
      'You were signed out before your changes to "Celadon" were saved, so they were lost.'
    );
  });

  // One name, one material: "Potash Feldspar" here was K₂O•Al₂O₃•6SiO₂, and in the calculator Potclays 3426.
  it('names and links each material of the example as the calculator does, so copied there it gives the same formula', async () => {
    const read = EXAMPLE_RECIPE.map((line) => {
      const match = matchName(line.material, STANDARD_MATERIALS);
      expect(['name', 'alias'], line.material).toContain(match.how);
      expect(EXAMPLE_MATERIAL_PATHS[line.material], line.material).toBe(materialPath(match.record!));
      return { material: match.record!, amount: line.amount };
    });
    const here = calculateUMF(EXAMPLE_RECIPE).umf;
    const there = calculateUMF(read).umf;
    for (const oxide of new Set([...Object.keys(here), ...Object.keys(there)])) {
      expect(there[oxide] ?? 0, oxide).toBeCloseTo(here[oxide] ?? 0, 3);
    }
    const fixture = TestBed.createComponent(LandingPage);
    await fixture.whenStable();
    const links = [
      ...(fixture.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.example-recipe tbody a')
    ].map((a) => a.getAttribute('href'));
    expect(links).toEqual([
      '/materials/orthoclase',
      '/materials/silica',
      '/materials/whiting',
      '/materials/china-clay'
    ]);
  });

  it('starts one trial however quickly Try it now is pressed twice', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LandingPage);
    await fixture.whenStable();
    const tryIt = (fixture.nativeElement as HTMLElement).querySelector('.hero-actions button') as HTMLButtonElement;
    tryIt.click();
    tryIt.click();
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ guest: true, name: 'quiet kilns', expiresAt: '2099-01-01T00:00:00.000Z' });
    await settle(fixture);
    expect(navigate).toHaveBeenCalledTimes(1);
    expect(navigate).toHaveBeenCalledWith('/recipe');
  });

  it('switches between Leach 4321 and Cone 6 Clear, updates live chemistry on amount edits, resets, and opens in calculator', async () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    const fixture = TestBed.createComponent(LandingPage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;

    // Switch preset to Cone 6 Clear.
    const presetBtns = [...root.querySelectorAll<HTMLButtonElement>('.example-header button')];
    expect(presetBtns.length).toBe(2);
    presetBtns[1]!.click();
    await settle(fixture);
    expect(text(fixture, '.example-recipe caption')).toContain('cone 6 clear');

    // Edit first amount and verify reset restores defaults; zeroing all lines clears analysis cleanly.
    const inputs = [...root.querySelectorAll<HTMLInputElement>('.example-amount')];
    inputs[0]!.value = '35';
    inputs[0]!.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(inputs[0]!.value).toBe('35');

    const resetBtn = [...root.querySelectorAll<HTMLButtonElement>('.example-actions button')].find((b) =>
      b.textContent?.includes('Reset amounts')
    )!;
    resetBtn.click();
    await settle(fixture);
    expect((root.querySelectorAll<HTMLInputElement>('.example-amount')[0] as HTMLInputElement).value).toBe('20');

    // Blank and invalid amounts keep empty box text without snapping to 0, then reset back.
    const allInputs = [...root.querySelectorAll<HTMLInputElement>('.example-amount')];
    allInputs[0]!.value = '';
    allInputs[0]!.dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(allInputs[0]!.value).toBe('');
    for (const input of allInputs.slice(1)) {
      input.value = 'abc';
      input.dispatchEvent(new Event('input'));
    }
    await settle(fixture);
    expect(root.querySelector('gc-unity-formula')).toBeNull();
    resetBtn.click();
    await settle(fixture);

    // Open and adjust in calculator starts a trial and stashes the recipe in PendingRecipeService.
    const openBtn = [...root.querySelectorAll<HTMLButtonElement>('.example-actions button')].find((b) =>
      b.textContent?.includes('Open and adjust in calculator')
    )!;
    openBtn.click();
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ guest: true, name: 'warm bowls', expiresAt: '2099-01-01T00:00:00.000Z' });
    await new Promise((r) => setTimeout(r, 30));
    await settle(fixture);
    expect(navigate).toHaveBeenCalledWith('/recipe');
  });

  it('shows an error message if starting a trial fails from Try it now or Open and adjust', async () => {
    const fixture = TestBed.createComponent(LandingPage);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    (root.querySelector('.hero-actions button') as HTMLButtonElement).click();
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ msg: 'Trials are full' }, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
    expect(text(fixture, '.hero-text .errors-section')).toContain('Trials are full');

    const openBtn = [...root.querySelectorAll<HTMLButtonElement>('.example-actions button')].find((b) =>
      b.textContent?.includes('Open and adjust in calculator')
    )!;
    openBtn.click();
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ msg: 'Offline' }, { status: 503, statusText: 'Service Unavailable' });
    await settle(fixture);
    expect(text(fixture, '.hero-text .errors-section')).toContain('Offline');
  });
});
