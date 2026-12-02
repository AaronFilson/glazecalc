import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { GcIcon, type IconName } from './icon';

const ALL_ICONS: readonly IconName[] = [
  'flask',
  'sliders',
  'flame',
  'palette',
  'scale',
  'sparkles',
  'save',
  'copy',
  'printer',
  'compare',
  'plus',
  'trash',
  'help',
  'book',
  'paste',
  'blend',
  'target',
  'warning',
  'layout',
  'columns',
  'steps',
  'check',
  'undo',
  'droplet',
  'file',
  'more'
];

@Component({
  imports: [GcIcon],
  template: `<gc-icon [name]="name()" [size]="size()" />`
})
class IconHost {
  readonly name = signal<IconName>('flask');
  readonly size = signal(16);
}

describe('GcIcon', () => {
  it('renders an aria-hidden 24x24 stroke SVG with default and custom sizes', async () => {
    const fixture = TestBed.createComponent(IconHost);
    await fixture.whenStable();
    const icon = (fixture.nativeElement as HTMLElement).querySelector('gc-icon')!;
    const svg = icon.querySelector('svg.gc-icon')!;

    expect(svg.getAttribute('viewBox')).toBe('0 0 24 24');
    expect(svg.getAttribute('width')).toBe('16');
    expect(svg.getAttribute('height')).toBe('16');
    expect(svg.getAttribute('fill')).toBe('none');
    expect(svg.getAttribute('stroke')).toBe('currentColor');
    expect(svg.getAttribute('stroke-width')).toBe('1.8');
    expect(svg.getAttribute('stroke-linecap')).toBe('round');
    expect(svg.getAttribute('stroke-linejoin')).toBe('round');
    expect(svg.getAttribute('aria-hidden')).toBe('true');
    expect(svg.getAttribute('focusable')).toBe('false');

    fixture.componentInstance.size.set(20);
    await fixture.whenStable();
    expect(svg.getAttribute('width')).toBe('20');
    expect(svg.getAttribute('height')).toBe('20');
  });

  it('renders SVG shape elements with zero text nodes for every IconName', async () => {
    const fixture = TestBed.createComponent(IconHost);
    for (const iconName of ALL_ICONS) {
      fixture.componentInstance.name.set(iconName);
      await fixture.whenStable();
      const icon = (fixture.nativeElement as HTMLElement).querySelector('gc-icon')!;
      const svg = icon.querySelector('svg.gc-icon')!;
      const shapes = svg.querySelectorAll('path, circle, rect, line, polyline, polygon');
      expect(shapes.length, `expected SVG shapes for icon "${iconName}"`).toBeGreaterThan(0);
      expect(icon.textContent, `expected zero text inside icon "${iconName}"`).toBe('');
    }
  });
});
