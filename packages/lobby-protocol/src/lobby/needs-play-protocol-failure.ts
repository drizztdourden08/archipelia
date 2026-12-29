/* @layer protocol @kind logic */
import type { LobbyKind } from '../protocol/play.type';
import type { Failure } from '../protocol/protocol.type';
import { PLAY_PROTOCOL_VERSION } from '../protocol/play.constants';

const needsPlayProtocolFailure = (kind: LobbyKind): Failure => ({
  code: 'protocol-unsupported',
  message: `This ${kind.play} lobby needs protocol ${PLAY_PROTOCOL_VERSION}.`,
  supported: [PLAY_PROTOCOL_VERSION],
});

export { needsPlayProtocolFailure };
