/* @layer core @kind logic */
import type { LobbyStarted } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, SlotUpload } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { roomInfo } from './room-info';
import { slotResult } from './slot-result';

const playingSlots = (lobby: Lobby, memberId: string): SlotUpload[] => {
  const member = lobby.members.find((candidate) => candidate.id === memberId);
  if (lobby.phase !== 'hosting' || lobby.room?.state !== 'hosting' || member?.admission !== 'approved') return [];
  return member.slots.filter((slot) => slot.state === 'ok');
};

const startedFor = async (ctx: LobbyContext, lobby: Lobby, memberId: string): Promise<LobbyStarted | null> => {
  const { room } = lobby;
  const slots = playingSlots(lobby, memberId);
  if (!room || !lobby.engine || slots.length === 0) return null;
  return {
    type: 'lobby.started',
    seed: room.seed,
    engine: { ap: lobby.engine.ap },
    room: await roomInfo(ctx, lobby, room, memberId),
    slots: slots.map((slot) => slotResult(room, slot.name, slot.game)),
  };
};

export { startedFor };
