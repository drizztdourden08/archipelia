/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION, needsPlayProtocolFailure, speaksToVersionOne } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { kindOf } from '../state/kind-of';

const protocolGate = (lobby: Lobby, version: number): Failure | null => {
  const kind = kindOf(lobby);
  return version >= PLAY_PROTOCOL_VERSION || speaksToVersionOne(kind) ? null : needsPlayProtocolFailure(kind);
};

export { protocolGate };
