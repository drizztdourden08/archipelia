/* @layer core @kind config */
const DEFAULT_ITEM_ART = 'chest';

const RUPEE_AMOUNT = /\brupees? \((\d+)\)/i;

const GEM_ART: readonly (readonly [number, string])[] = [
  [200, 'gem-gold'],
  [100, 'gem-silver'],
  [50, 'gem-purple'],
  [20, 'gem-red'],
  [5, 'gem-blue'],
  [0, 'gem'],
];

const ITEM_ART: readonly (readonly [RegExp, string])[] = [
  [/\b(?:sword|blade|knife)/, 'sword'],
  [/\bshield/, 'shield'],
  [/\b(?:bombchu|bomb|explos)/, 'bomb'],
  [/\b(?:slingshot|seeds)/, 'slingshot'],
  [/\b(?:arrows?|bow)\b/, 'bow'],
  [/\b(?:hookshot|hook|grappl)/, 'hook'],
  [/\bboomerang/, 'boomerang'],
  [/\bhammer/, 'hammer'],
  [/\bboss key/, 'boss-key'],
  [/\bkey/, 'key'],
  [/\bwallet/, 'purse'],
  [/\b(?:rupee|emerald|ruby|sapphire|gem|crystal)/, 'gem'],
  [/\b(?:heart|defense)/, 'heart'],
  [/\b(?:tunic|armor|mail)/, 'tunic'],
  [/\b(?:boots|shoes)/, 'boots'],
  [/\b(?:strength|gaunt|bracelet|glove)/, 'gauntlet'],
  [/\b(?:ocarina|flute)/, 'flute'],
  [/\b(?:song|minuet|bolero|serenade|requiem|nocturne|prelude|lullaby)/, 'song'],
  [/\bmedallion/, 'medallion'],
  [/\bmagic/, 'magic'],
  [/\bmask/, 'mask'],
  [/\bmushroom/, 'mushroom'],
  [/\b(?:letter|card|prescription|claim|ticket)/, 'letter'],
  [/\b(?:nut|seed|bean)/, 'nut'],
  [/\bstick/, 'stick'],
  [/\b(?:scale|fish)/, 'scale'],
  [/\bmap/, 'map'],
  [/\bcompass/, 'compass'],
  [/\b(?:token|skull)/, 'skull'],
  [/\b(?:bottle|potion|eyedrops|milk|frog)/, 'bottle'],
  [/\bstone of agony/, 'orb'],
  [/\b(?:fire|din)/, 'flame'],
  [/\b(?:wind|love)/, 'orb'],
  [/\bcow/, 'cow'],
];

export { DEFAULT_ITEM_ART, GEM_ART, ITEM_ART, RUPEE_AMOUNT };
