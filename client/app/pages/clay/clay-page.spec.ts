import { TestBed } from '@angular/core/testing';
import { ClayPage } from './clay-page';
import { API, httpMock, settle, testProviders } from '../../testing/test-providers';

describe('ClayPage', () => {
  afterEach(() => {
    httpMock().verify();
  });

  it('loads clays and saves a name-only studio clay without requiring a material recipe', async () => {
    TestBed.configureTestingModule({ providers: testProviders() });
    const fixture = TestBed.createComponent(ClayPage);
    fixture.detectChanges();

    httpMock()
      .expectOne(API + '/clays/getAll')
      .flush([]);
    httpMock()
      .expectOne(API + '/recipe/getAll')
      .flush([]);
    httpMock()
      .expectOne(API + '/firing/getAll')
      .flush([]);
    httpMock()
      .expectOne(API + '/materials/getStandard')
      .flush([]);
    httpMock()
      .expectOne(API + '/materials/getAll')
      .flush([]);
    await settle(fixture);

    const el = fixture.nativeElement as HTMLElement;
    const nameInput = el.querySelector<HTMLInputElement>('#clay-name')!;
    nameInput.value = 'Studio Reclaim';
    nameInput.dispatchEvent(new Event('input'));
    await settle(fixture);

    const saveBtn = el.querySelector<HTMLButtonElement>('#clay-save-btn')!;
    saveBtn.click();

    const createReq = httpMock().expectOne(API + '/clays/create');
    expect(createReq.request.body.name).toBe('Studio Reclaim');
    createReq.flush({ _id: 'c1', name: 'Studio Reclaim', kind: 'clay body', rev: 0 });
    await settle(fixture);

    expect(el.textContent).toContain('Clay saved.');
    expect(el.querySelector('.my-clays-list')?.textContent).toContain('Studio Reclaim');
  });
});
