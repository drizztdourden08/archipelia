/* @layer server @kind config */
const TOP_KEYS = ['lobby', 'engine', 'games', 'players', 'options', 'room'] as const;

const LOBBY_KEYS = ['name', 'admission', 'seats'] as const;

const OPTION_KEYS = ['spoiler', 'race', 'hintCost', 'releaseMode', 'collectMode', 'remainingMode', 'progressionBalancing'] as const;

const GAME_KEYS = ['apworld', 'version', 'file'] as const;

const SPOILER_WORDS: Record<string, string> = { true: '3', false: '0' };

const ENGINE_VERSION = /^\d+(\.\d+){1,3}$/;

const SCALAR_TYPES = new Set(['string', 'number', 'boolean']);

export { ENGINE_VERSION, GAME_KEYS, LOBBY_KEYS, OPTION_KEYS, SCALAR_TYPES, SPOILER_WORDS, TOP_KEYS };
