/* @layer server @kind logic */
import { RANGES } from './lobby-set.constants';
import { readTextValue } from './read-text-value';
import { readWholeValue } from './read-whole-value';

const readRoomValue = (key: string, value: string): Record<string, unknown> => {
  const at = value.indexOf(':');
  const kind = (at < 0 ? value : value.slice(0, at)).toLowerCase();
  const rest = at < 0 ? '' : value.slice(at + 1);
  if (kind === 'local') return { kind, port: readWholeValue(`${key} port`, rest, RANGES.port) };
  if (kind === 'remote') return { kind, serverId: readTextValue(`${key} server`, rest) };
  if (kind !== 'archipelago-gg') throw new Error(`${key} must be local:<port>, archipelago-gg, archipelago-gg:<https url> or remote:<server id>.`);
  if (rest !== '' && !rest.startsWith('https://')) throw new Error(`${key} address must start with https://`);
  return rest === '' ? { kind } : { kind, baseUrl: rest };
};

export { readRoomValue };
