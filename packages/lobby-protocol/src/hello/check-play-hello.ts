/* @layer protocol @kind logic */
import type { PlayHello } from '../messages/play-hello.type';
import type { Failure } from '../protocol/protocol.type';
import type { PlayHelloLobby } from './check-play-hello.type';
import { PLAY_CAPABILITIES } from '../protocol/play.constants';
import { checkHello } from './check-hello';

const missing = (field: string, message: string): Failure => ({ code: 'metadata-missing', message, field });

const checkArchipelagoPart = (hello: PlayHello): Failure | null => {
  const { archipelago, worlds, slots } = hello;
  if (archipelago === undefined) return missing('archipelago', 'An Archipelago room needs the archipelago version.');
  if (worlds === undefined) return missing('worlds', 'An Archipelago room needs the worlds list.');
  if (slots === undefined || slots.length === 0) return missing('slots', 'An Archipelago room needs at least one slot.');
  return checkHello({ ...hello, archipelago, worlds, slots });
};

const checkGame = (hello: PlayHello, lobby: PlayHelloLobby): Failure | null => {
  if (hello.game === undefined) {
    return lobby.room === 'archipelago' ? null : missing('game', 'This lobby needs the game id and version.');
  }
  if (lobby.game === undefined) return null;
  if (hello.game.id === lobby.game.id && hello.game.version === lobby.game.version) return null;
  return {
    code: 'game-mismatch',
    message: `This lobby plays ${lobby.game.id} ${lobby.game.version}. The client runs ${hello.game.id} ${hello.game.version}.`,
    field: 'game',
  };
};

const checkPlayCapabilities = (hello: PlayHello, lobby: PlayHelloLobby): Failure | null => {
  const needed: readonly string[] = PLAY_CAPABILITIES[lobby.play];
  const absent = needed.find((capability) => !hello.capabilities.includes(capability));
  return absent === undefined ? null : missing('capabilities', `A ${lobby.play} lobby needs the ${absent} capability.`);
};

const checkRoomPart = (hello: PlayHello, { play, room }: PlayHelloLobby): Failure | null => {
  if (room !== 'archipelago') return null;
  if (play === 'together') return checkArchipelagoPart(hello);
  return hello.archipelago === undefined ? missing('archipelago', 'An Archipelago race needs the archipelago version.') : null;
};

const checkPlayHello = (hello: PlayHello, lobby: PlayHelloLobby): Failure | null =>
  checkPlayCapabilities(hello, lobby) ??
  checkGame(hello, lobby) ??
  checkRoomPart(hello, lobby);

export { checkPlayHello };
