/* @layer server @kind config */
const CREATE_VALUE_FLAGS: Readonly<Record<string, string>> = {
  admission: 'admission', seats: 'seats', 'hint-cost': 'hintCost', 'release-mode': 'releaseMode', 'collect-mode': 'collectMode', 'remaining-mode': 'remainingMode',
};

const CREATE_SWITCH_PAIRS: Readonly<Record<string, string>> = { spoiler: 'spoiler=3', race: 'race=true' };

export { CREATE_SWITCH_PAIRS, CREATE_VALUE_FLAGS };
