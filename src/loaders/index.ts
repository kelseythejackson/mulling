/**
 * mulling/loaders: the built-in loaders, one per file. Import only the ones you use and pass them to `use()`.
 *
 * ```js
 * import { mount, use } from 'mulling/core';
 * import { coil, tide } from 'mulling/loaders';
 * use(coil, tide);
 * ```
 *
 * Each export is a plain object, so bundlers drop the ones you don't import.
 *
 * @module mulling/loaders
 */
import type { LoaderDef } from '../types';
import { blink } from './blink';
import { breath } from './breath';
import { coil } from './coil';
import { ember } from './ember';
import { hum } from './hum';
import { murmur } from './murmur';
import { orbit } from './orbit';
import { pond } from './pond';
import { scribble } from './scribble';
import { skim } from './skim';
import { sweep } from './sweep';
import { tide } from './tide';

export { blink, breath, coil, ember, hum, murmur, orbit, pond, scribble, skim, sweep, tide };

/** Every built-in loader, in gallery order: CSS loaders first, then canvas, each roughly by state. */
export const allLoaders: readonly LoaderDef[] = [breath, orbit, ember, skim, tide, blink, murmur, sweep, coil, scribble, pond, hum];

/** The three loaders the working states show by default: thinking → breath, searching → murmur, writing → tide. */
export const stateLoaders: readonly LoaderDef[] = [breath, murmur, tide];
