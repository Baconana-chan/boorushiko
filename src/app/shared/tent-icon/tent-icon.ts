import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Preferences } from '../../core/preferences';

/** safe / mixed / adult follow the rating filter; sensitive wins when the opt-in is on. */
export type TentVariant = 'safe' | 'mixed' | 'adult' | 'sensitive';

export const TENT_COLORS: Record<TentVariant, string> = {
  safe: '#3ed598',
  mixed: '#ffa24c',
  adult: '#f75fa6',
  sensitive: '#ff4f7b',
};

/** Two lobes and a point, drawn in a 10×10 box so it can be scaled and translated. */
const HEART_PATH =
  'M5 9.5C5 9.5.5 6.4.5 3.4.5 1.7 1.8.5 3.5.5c.9 0 1.5.4 1.5.9 0-.5.6-.9 1.5-.9 1.7 0 3 1.2 3 2.9 0 3-4.5 6.1-4.5 6.1Z';

@Component({
  selector: 'tent-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host {
      display: inline-block;
      flex: none;
      vertical-align: -0.08em;
    }
  `,
  template: `
    <svg
      viewBox="0 0 24 24"
      class="h-full w-full"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      @if (hearts()) {
        <g [attr.fill]="heartColor()">
          <path [attr.d]="heart0" transform="translate(.6 1.4) scale(.44)" />
          <path [attr.d]="heart0" transform="translate(18.4 3.2) scale(.4)" />
        </g>
      }
      <!-- One even-odd path: the roof stays solid while the door becomes a hole. -->
      <path [attr.fill]="color()" fill-rule="evenodd" [attr.d]="tent" />
    </svg>
  `,
})
export class TentIcon {
  private readonly prefs = inject(Preferences);

  readonly variant = computed<TentVariant>(() =>
    this.prefs.showSensitive() ? 'sensitive' : this.prefs.ratingMode(),
  );
  readonly color = computed(() => TENT_COLORS[this.variant()]);
  /** A lighter tint so the hearts stay readable on top of the dark UI. */
  readonly heartColor = computed(() => '#ffd0e2');
  readonly hearts = computed(() => this.variant() === 'sensitive');

  protected readonly heart0 = HEART_PATH;
  protected readonly tent = 'M12 2.4 22.4 21.6H1.6Z M12 10 17.2 21.6H6.8Z';
}
