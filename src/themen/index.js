// Alle Themenseiten. b = Bereiche, in denen ein Thema erscheint.
import { themen as kopfHals } from './kopf-hals.js';
import { themenAllgemein } from './allgemein.js';
import { themenRumpf } from './rumpf.js';
import { themenArm } from './arm.js';
import { themenBein } from './bein.js';

export const themen = [...kopfHals.map((t) => ({ ...t, b: t.id === 'fachbegriffe' ? ['kopf-hals', 'allgemein', 'rumpf', 'arm', 'bein'] : ['kopf-hals'] })), ...themenAllgemein, ...themenRumpf, ...themenArm, ...themenBein];
export const themaNachId = new Map(themen.map((t) => [t.id, t]));
