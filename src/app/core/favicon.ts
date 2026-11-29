import { computed, effect, inject, Injectable } from '@angular/core';
import type { TentVariant } from '../shared/tent-icon/tent-icon';
import { Preferences } from './preferences';

const FILES: Record<TentVariant, string> = {
  safe: 'favicon-safe.svg',
  mixed: 'favicon-mixed.svg',
  adult: 'favicon-adult.svg',
  sensitive: 'favicon-sensitive.svg',
};

/**
 * The tab icon follows the content filter: green for Safe, orange for Mixed,
 * pink for Adult and the same tent with hearts once sensitive tags are on.
 */
@Injectable({ providedIn: 'root' })
export class Favicon {
  private readonly prefs = inject(Preferences);

  readonly variant = computed<TentVariant>(() =>
    this.prefs.showSensitive() ? 'sensitive' : this.prefs.ratingMode(),
  );

  constructor() {
    effect(() => this.apply(this.variant()));
  }

  private apply(variant: TentVariant): void {
    if (typeof document === 'undefined') return;
    let link = document.head.querySelector<HTMLLinkElement>('link[data-tent-icon]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      link.type = 'image/svg+xml';
      document.head.append(link);
    }
    link.setAttribute('data-tent-icon', '');
    link.href = FILES[variant];
  }
}
