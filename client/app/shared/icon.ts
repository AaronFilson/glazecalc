import { Component, input } from '@angular/core';

export type IconName =
  | 'flask'
  | 'sliders'
  | 'flame'
  | 'palette'
  | 'scale'
  | 'sparkles'
  | 'save'
  | 'copy'
  | 'printer'
  | 'compare'
  | 'plus'
  | 'trash'
  | 'help'
  | 'book'
  | 'paste'
  | 'blend'
  | 'target'
  | 'warning'
  | 'layout'
  | 'columns'
  | 'steps'
  | 'check'
  | 'undo'
  | 'droplet'
  | 'file'
  | 'share'
  | 'more';

/**
 * Decorative inline 24x24 Lucide-style stroke SVG icon.
 * Hidden from assistive technology (`aria-hidden="true"`) with zero text nodes so
 * host labels and button accessible names remain clean across all languages.
 */
@Component({
  selector: 'gc-icon',
  template: `<svg
    class="gc-icon"
    [attr.width]="size()"
    [attr.height]="size()"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    @switch (name()) {
      @case ('flask') {
        <path d="M9 3h6" />
        <path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        <path d="M7.5 14h9" />
      }
      @case ('sliders') {
        <line x1="21" y1="6" x2="14" y2="6" />
        <line x1="10" y1="6" x2="3" y2="6" />
        <circle cx="12" cy="6" r="2" />
        <line x1="21" y1="12" x2="18" y2="12" />
        <line x1="14" y1="12" x2="3" y2="12" />
        <circle cx="16" cy="12" r="2" />
        <line x1="21" y1="18" x2="10" y2="18" />
        <line x1="6" y1="18" x2="3" y2="18" />
        <circle cx="8" cy="18" r="2" />
      }
      @case ('flame') {
        <path
          d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5Z"
        />
      }
      @case ('palette') {
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path
          d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"
        />
      }
      @case ('scale') {
        <path d="M12 3v18" />
        <path d="M8 21h8" />
        <path d="M4 7h16" />
        <path d="M5 7 2 14a3 3 0 0 0 6 0L5 7Z" />
        <path d="M19 7 16 14a3 3 0 0 0 6 0l-3-7Z" />
      }
      @case ('sparkles') {
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
        <path d="M19 3v4" />
        <path d="M21 5h-4" />
        <path d="M5 17v4" />
        <path d="M7 19H3" />
      }
      @case ('save') {
        <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
        <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
        <path d="M7 3v4a1 1 0 0 0 1 1h7" />
      }
      @case ('copy') {
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      }
      @case ('printer') {
        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
        <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
        <rect x="6" y="14" width="12" height="8" rx="1" />
      }
      @case ('compare') {
        <path d="M17 4l3 3-3 3" />
        <path d="M4 7h16" />
        <path d="M7 20l-3-3 3-3" />
        <path d="M20 17H4" />
      }
      @case ('plus') {
        <path d="M5 12h14" />
        <path d="M12 5v14" />
      }
      @case ('trash') {
        <path d="M3 6h18" />
        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      }
      @case ('help') {
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <path d="M12 17h.01" />
      }
      @case ('book') {
        <path d="M12 7v14" />
        <path
          d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
        />
      }
      @case ('paste') {
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      }
      @case ('blend') {
        <circle cx="9" cy="9" r="6" />
        <circle cx="15" cy="15" r="6" />
      }
      @case ('target') {
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      }
      @case ('warning') {
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      }
      @case ('layout') {
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      }
      @case ('columns') {
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M12 3v18" />
      }
      @case ('steps') {
        <path d="M9 6h11" />
        <path d="M9 12h11" />
        <path d="M9 18h11" />
        <circle cx="4.5" cy="6" r="1" fill="currentColor" />
        <circle cx="4.5" cy="12" r="1" fill="currentColor" />
        <circle cx="4.5" cy="18" r="1" fill="currentColor" />
      }
      @case ('check') {
        <path d="M20 6 9 17l-5-5" />
      }
      @case ('undo') {
        <path d="M3 7v6h6" />
        <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
      }
      @case ('droplet') {
        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
      }
      @case ('file') {
        <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      }
      @case ('share') {
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      }
      @case ('more') {
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
        <circle cx="5" cy="12" r="1" fill="currentColor" />
      }
    }
  </svg>`,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: none;
      line-height: 0;
    }
    .gc-icon {
      display: block;
      flex: none;
    }
  `
})
export class GcIcon {
  readonly name = input.required<IconName>();
  readonly size = input(16);
}
