import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { MaterialComparePage } from './material-compare-page';
import { testProviders } from '../../testing/test-providers';

describe('MaterialComparePage', () => {
  it('compares selected standard materials side by side from ?m query parameter', async () => {
    TestBed.configureTestingModule({
      providers: [
        ...testProviders(),
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { queryParamMap: new Map([['m', 'epk-kaolin,om-4-ball-clay']]) } }
        }
      ]
    });
    const fixture = TestBed.createComponent(MaterialComparePage);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Compare raw clay & ceramic materials');
    expect(el.textContent).toContain('SiO₂');
  });
});
