/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';

const roomText = ({ room }: AdminLobby['options']): string => {
  if (room.kind === 'local') return `local, port ${room.port}`;
  if (room.kind === 'remote') return `remote server ${room.serverId}`;
  return room.baseUrl ? `archipelago-gg, ${room.baseUrl}` : 'archipelago-gg';
};

const optionPairs = ({ options }: AdminLobby): [string, string][] => [
  ['admission', options.admission],
  ['listed', String(options.listed !== false)],
  ['allowUnlisted', String(options.allowUnlisted)],
  ['allowedGames', options.allowedGames && options.allowedGames.length > 0 ? options.allowedGames.join(', ') : 'any'],
  ['maxSlots', String(options.maxSlots)],
  ['room', roomText(options)],
  ['spoiler', String(options.generator.spoiler)],
  ['race', String(options.generator.race)],
  ['progressionBalancing', String(options.generator.progressionBalancing)],
  ['hintCost', String(options.server.hintCost)],
  ['releaseMode', options.server.releaseMode],
  ['collectMode', options.server.collectMode],
  ['remainingMode', options.server.remainingMode],
  ['autoShutdownMinutes', String(options.server.autoShutdownMinutes)],
];

export { optionPairs };
