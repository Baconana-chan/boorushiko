import { inject, Injectable, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

/**
 * The four chibi sprites in `public/ddlc/`, in the order 0–3 uses them, so
 * 01:** reads D-D-L-C. Each clock digit takes `sprite[digit % 4]`.
 */
export const DDLC_SPRITES = ['d-1', 'd-2', 'l', 'c'] as const;

/** Unambiguous character tags; a bare `yuri` is the genre tag, so it is not here. */
const CHARACTER_TAGS = new Set(['monika', 'sayori', 'natsuki', 'ddlc']);

/** Matches the copyright tag and qualified character tags like `yuri_(doki_doki_literature_club)`. */
export function isDdlcTag(name: string): boolean {
  const tag = name.trim().toLowerCase().replace(/\s+/g, '_');
  if (!tag || tag.startsWith('-')) return false;
  return tag.includes('doki_doki_literature_club') || CHARACTER_TAGS.has(tag);
}

export function hasDdlcTag(tags: ReadonlyArray<{ name: string }>): boolean {
  return tags.some((tag) => isDdlcTag(tag.name));
}

/** Keeps the header clock on DDLC sprites while the open art is from the game. */
@Injectable({ providedIn: 'root' })
export class DdlcMode {
  private readonly router = inject(Router);
  readonly active = signal(false);

  constructor() {
    // Every navigation starts clean; the page that loads the art turns it back on.
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) this.active.set(false);
    });
  }
}
