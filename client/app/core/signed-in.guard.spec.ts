import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { API, httpMock, testProviders } from '../testing/test-providers';
import { routes } from '../app.routes';
import { sameSitePath, signInThenBackGuard, signedInGuard, visitorsOnlyGuard } from './signed-in.guard';

describe('signedInGuard and visitorsOnlyGuard', () => {
  let configured = false;
  const setup = (session: 'account' | 'trial' | null) => {
    configured = true;
    localStorage.clear();
    if (session) localStorage.setItem('session', session);
    TestBed.configureTestingModule({ providers: testProviders() });
  };
  const run = (guard: typeof signedInGuard) =>
    TestBed.runInInjectionContext(() => guard({} as never, {} as never)) as Promise<boolean | UrlTree>;
  const url = (result: unknown) => TestBed.inject(Router).serializeUrl(result as UrlTree);
  /** Answers the guards' first check with the server. */
  const verify = (body: object, status = 200) =>
    httpMock()
      .expectOne(API + '/verify')
      .flush(body, { status, statusText: status === 200 ? 'OK' : 'Unauthorized' });

  // The route-list tests below need no HTTP, so they set nothing up.
  afterEach(() => {
    if (configured) httpMock().verify();
    configured = false;
  });

  it('lets signed-in users into the app, once the server confirms it, and sends them from the intro page home', async () => {
    setup('account');
    const result = run(signedInGuard);
    verify({ msg: 'User verified', id: 'u1', email: 'a@b.com' });
    expect(await result).toBe(true);
    // The server is asked once; later navigations use the answer.
    expect(url(await run(visitorsOnlyGuard))).toBe('/home');
  });

  it('sends signed-out visitors to sign in without asking the server, and shows them the intro page', async () => {
    setup(null);
    const result = await run(signedInGuard);
    expect(result).toBeInstanceOf(UrlTree);
    expect(url(result)).toBe('/signin');
    expect(await run(visitorsOnlyGuard)).toBe(true);
  });

  it('sends someone whose cookie expired while the site was closed to sign in, not into the app', async () => {
    setup('account');
    const result = run(signedInGuard);
    verify({ msg: 'No token yet, so there is no email to find. Goodbye.' });
    expect(url(await result)).toBe('/signin');

    TestBed.resetTestingModule();
    setup('account');
    const rejected = run(signedInGuard);
    verify({ msg: 'could not authenticate user' }, 401);
    expect(url(await rejected)).toBe('/signin');
  });

  it('sends a visitor whose trial just ran out to the start page, which says so', async () => {
    setup('trial');
    localStorage.setItem('trial', JSON.stringify({ name: 'rusty humble jugs', expiresAt: '2020-01-01T00:00:00Z' }));
    expect(url(await run(signedInGuard))).toBe('/');
    expect(await run(visitorsOnlyGuard)).toBe(true);
  });

  it('sends a signed-out visitor of the consent page to sign in, and back to it after', async () => {
    setup(null);
    const result = await TestBed.runInInjectionContext(() =>
      signInThenBackGuard({} as never, { url: '/connect/aB3_dE5-gH7iJ9kL1mN' } as never)
    );
    expect(url(result)).toBe('/signin?next=%2Fconnect%2FaB3_dE5-gH7iJ9kL1mN');
    TestBed.resetTestingModule();
    setup('account');
    const signedIn = TestBed.runInInjectionContext(() =>
      signInThenBackGuard({} as never, { url: '/connect/aB3_dE5-gH7iJ9kL1mN' } as never)
    ) as Promise<boolean | UrlTree>;
    verify({ msg: 'User verified', id: 'u1', email: 'a@b.com' });
    expect(await signedIn).toBe(true);
  });

  it('takes only this site’s pages as the page to come back to', () => {
    expect(sameSitePath('/connect/abc')).toBe('/connect/abc');
    expect(sameSitePath('/recipe?id=1')).toBe('/recipe?id=1');
    for (const bad of [
      null,
      undefined,
      42,
      '',
      'connect/abc',
      'https://evil.example',
      '//evil.example',
      '/\\evil.example',
      '/ /evil',
      '/a\nb',
      'javascript:alert(1)',
      '/signin',
      '/signup?next=/x',
      '/' + 'a'.repeat(200)
    ]) {
      expect(sameSitePath(bad), String(bad)).toBeNull();
    }
  });

  it('guards every page that loads the user’s data, and only those', () => {
    const guarded = routes
      .filter((r) => r.canActivate?.includes(signedInGuard))
      .map((r) => r.path)
      .sort();
    expect(guarded).toEqual([
      'account',
      'account/apps',
      'additive',
      'blends',
      'clay',
      'firing',
      'home',
      'import',
      'material',
      'notes',
      'recipe',
      'solve',
      'trash'
    ]);
  });

  it('keeps the public pages public', () => {
    const open = routes.filter((r) => !r.canActivate?.length && r.path !== '**').map((r) => r.path);
    expect(open).toEqual([
      'advice',
      'guides',
      'guides/glazing-basics',
      'guides/making-a-glaze',
      'guides/safe-mixing',
      'guides/home-safety',
      'guides/firing',
      'guides/clay-and-glaze-fit',
      'guides/learn-with-john-britt',
      'guides/teaching-glaze-calculation',
      'cones',
      'shrinkage',
      'vitrification',
      'clays',
      'clays/:slug',
      'materials',
      'materials/compare',
      'materials/:slug',
      'famous-glazes',
      'famous-glazes/:slug',
      'about',
      'privacy',
      'terms',
      'assistants',
      'signin',
      'signup',
      'forgot',
      'reset',
      'confirm-email',
      'shared'
    ]);
  });

  it('starts a lazy trial for /recipe with deep-link query params, and preserves ?next= when redirecting deep links', async () => {
    setup(null);
    const paramMap = { has: (k: string) => k === 'famous' };
    const lazy = TestBed.runInInjectionContext(() =>
      signedInGuard(
        { routeConfig: { path: 'recipe' }, queryParamMap: paramMap } as never,
        {
          url: '/recipe?famous=shino'
        } as never
      )
    ) as Promise<boolean | UrlTree>;
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ guest: true, name: 'soft glazes', expiresAt: '2099-01-01T00:00:00.000Z' });
    expect(await lazy).toBe(true);

    // If starting the trial fails on a deep link, redirects to /signin?next=...
    TestBed.resetTestingModule();
    setup(null);
    const fallback = TestBed.runInInjectionContext(() =>
      signedInGuard(
        { routeConfig: { path: 'recipe' }, queryParamMap: paramMap } as never,
        {
          url: '/recipe?famous=shino'
        } as never
      )
    ) as Promise<boolean | UrlTree>;
    await new Promise((r) => setTimeout(r, 0));
    httpMock()
      .expectOne({ method: 'POST', url: API + '/guest' })
      .flush({ msg: 'Trials full' }, { status: 503, statusText: 'Service Unavailable' });
    expect(url(await fallback)).toBe('/signin?next=%2Frecipe%3Ffamous%3Dshino');

    // PendingRecipeService owner verification clears session-recovery drafts on account mismatch only.
    const { PendingRecipeService } = await import('./pending-recipe.service');
    const pending = TestBed.inject(PendingRecipeService);
    pending.put({ title: 'Draft', materials: [] }, { ownerEmail: 'Alice@Example.com', action: 'shelf' });
    expect(pending.isRecovery()).toBe(true);
    expect(pending.peek()?.title).toBe('Draft');
    pending.verifyOwner('alice@example.com');
    expect(pending.peek()?.title).toBe('Draft');
    expect(pending.takeAction()).toBe('shelf');
    pending.verifyOwner('bob@example.com');
    expect(pending.peek()).toBeNull();
    expect(pending.isRecovery()).toBe(false);
  });
});
