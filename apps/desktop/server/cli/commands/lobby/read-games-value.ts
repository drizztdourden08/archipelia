/* @layer server @kind logic */
import { GAME_LIMIT } from './lobby-set.constants';

const readGamesValue = (key: string, value: string): string[] => {
  const games = value.split(',').map((game) => game.trim()).filter((game) => game !== '' && game.toLowerCase() !== 'any');
  if (games.length > GAME_LIMIT) throw new Error(`${key} takes at most ${GAME_LIMIT} games.`);
  return [...new Set(games)];
};

export { readGamesValue };
