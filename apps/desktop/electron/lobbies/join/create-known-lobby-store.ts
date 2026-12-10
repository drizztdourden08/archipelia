/* @layer electron-main @kind logic */
import type { DataFiles } from '@archipelia/model';
import { createRecordStore } from '@archipelia/presets';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import { normalizePin } from '@drizztdourden08/archipelia-lobby-protocol';
import type { KnownLobbies, KnownLobby } from '../lobbies.type';
import { KNOWN_LOBBIES_DIR, UNSAFE_NAME } from './join.constants';

const createKnownLobbyStore = (files: DataFiles): KnownLobbies => {
  const records = createRecordStore<KnownLobby>(files, KNOWN_LOBBIES_DIR);
  const idOf = (host: string, port: number) => `${host.toLowerCase().replace(UNSAFE_NAME, '_')}_${port}`;

  const find = async (target: ServerTarget) => {
    const known = await records.get(idOf(target.host, target.port));
    return known?.host.toLowerCase() === target.host.toLowerCase() && known.port === target.port ? known.sha256 : undefined;
  };

  const trust = async (host: string, port: number, sha256: string) => {
    await records.put({ id: idOf(host, port), host, port, sha256: normalizePin(sha256) });
  };

  return { find, trust };
};

export { createKnownLobbyStore };
