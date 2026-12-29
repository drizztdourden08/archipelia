/* @layer core @kind logic */
import { PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import { kindOf } from '../../lobby/state/kind-of';
import type { AdvertisedRecord } from '../../network';
import type { ReachInput } from './reach.type';

const discoveryRecord = async (input: ReachInput): Promise<AdvertisedRecord> => {
  const open = (await input.lobbies()).filter((lobby) => lobby.phase === 'open');
  const ap = open.find((lobby) => lobby.engine)?.engine?.ap ?? (await input.fallbackAp());
  const play = [...new Set(open.map((lobby) => kindOf(lobby).play))];
  return { name: input.server.name, id: input.server.id, protocol: PROTOCOL_VERSION, ...(ap === undefined ? {} : { ap }), open: open.length > 0, ...(play.length > 0 ? { play } : {}) };
};

export { discoveryRecord };
