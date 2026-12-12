/* @layer core @kind config */
const DEFAULT_AREA_ART = 'dungeon';

const AREA_ART: readonly (readonly [RegExp, string])[] = [
  [/\bforest temple/, 'forest'],
  [/\bfire temple/, 'volcano'],
  [/\bwater temple/, 'water'],
  [/\bshadow temple/, 'graveyard'],
  [/\bspirit temple/, 'desert'],
  [/\bice cavern/, 'ice'],
  [/\b(?:forest|wood|deku|kokiri|meadow)/, 'forest'],
  [/\b(?:lake|river|domain|fountain|water|jabu)/, 'water'],
  [/\b(?:fire|crater|volcan)/, 'volcano'],
  [/\b(?:field|ranch)/, 'field'],
  [/\b(?:village|market|city|town|kak)/, 'town'],
  [/\b(?:desert|gerudo|wasteland|colossus|valley|spirit)/, 'desert'],
  [/\b(?:castle|tower)/, 'castle'],
  [/\b(?:grave|shadow|well)/, 'graveyard'],
  [/\b(?:ice|snow)/, 'ice'],
  [/\b(?:mountain|trail)/, 'mountain'],
  [/\b(?:temple|sheik|song)/, 'temple'],
];

export { AREA_ART, DEFAULT_AREA_ART };
