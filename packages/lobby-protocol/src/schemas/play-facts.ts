/* @layer protocol @kind data */

const PLAY_FACT_PROPERTIES = {
  play: { $ref: '#/$defs/lobbyPlay' },
  room: { $ref: '#/$defs/lobbyRoom' },
  game: { $ref: '#/$defs/gameId' },
  gameVersion: { $ref: '#/$defs/text64' },
};

export { PLAY_FACT_PROPERTIES };
