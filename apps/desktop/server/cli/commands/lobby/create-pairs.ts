/* @layer server @kind logic */
const VALUE_FLAGS: Record<string, string> = {
  admission: 'admission', seats: 'seats', 'hint-cost': 'hintCost', 'release-mode': 'releaseMode', 'collect-mode': 'collectMode', 'remaining-mode': 'remainingMode',
};

const SWITCH_PAIRS: Record<string, string> = { spoiler: 'spoiler=3', race: 'race=true' };

const createPairs = (flags: Readonly<Record<string, string>>): string[] => [
  ...Object.entries(VALUE_FLAGS).filter(([flag]) => flag in flags).map(([flag, key]) => `${key}=${flags[flag] ?? ''}`),
  ...Object.entries(SWITCH_PAIRS).filter(([flag]) => flag in flags).map(([, pair]) => pair),
];

export { createPairs };
