/* @layer core @kind logic */
import type { Hello, PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyKindChoice } from '@archipelia/model';
import type { JoinHello } from './join-lobby.type';

const readHello = (hello: Hello | PlayHello, { room }: LobbyKindChoice, version: number): JoinHello => {
  if (version < PLAY_PROTOCOL_VERSION) return { ...(hello as Hello), protocolVersion: version };
  const play = hello as PlayHello;
  const seated = room === 'archipelago';
  return {
    ...play,
    archipelago: play.archipelago ?? { version: '' },
    slots: seated ? (play.slots ?? []) : [],
    worlds: seated ? (play.worlds ?? []) : [],
    protocolVersion: version,
  };
};

export { readHello };
