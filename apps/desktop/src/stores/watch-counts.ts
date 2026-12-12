/* @layer renderer-app @kind logic */
import { Client, itemsHandlingFlags } from 'archipelago.js';
import type { RoomPlayer } from '@archipelia/sessions/live-room';
import { TRACKER_TAGS } from './live-room-store.constants';
import { watchedOf } from './watched-of';
import { withWatched } from './with-watched';
import type { CountsInput } from './watch-counts.type';

const watchCount = async (input: CountsInput, player: RoomPlayer): Promise<void> => {
  const room = new Client();
  input.track(room);
  try {
    await room.login(input.url, player.name, '', { tags: TRACKER_TAGS, password: input.password, items: itemsHandlingFlags.minimal, slotData: false });
  } catch {
    room.socket.disconnect();
    return;
  }
  if (!input.current()) {
    room.socket.disconnect();
    return;
  }
  const publish = () => { if (input.current()) input.set((s) => ({ watched: withWatched(s.watched, watchedOf(room)) })); };
  publish();
  room.room.on('locationsChecked', publish);
};

const watchCounts = (input: CountsInput): void => {
  input.players.filter((player) => player.slot !== input.skip).forEach((player) => { void watchCount(input, player); });
};

export { watchCounts };
