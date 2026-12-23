/* @layer renderer-app @kind hook */
import { createSessionStore } from '@drizztdourden08/brock-react';
import type { LiveRoomState } from './live-room-store.type';

const useLiveRoomStore = createSessionStore<LiveRoomState>((set) => ({
  rooms: {},
  apply: (snapshot) => set((state) => (snapshot.sessionId === null ? state : { rooms: { ...state.rooms, [snapshot.sessionId]: snapshot } })),
  forget: (sessionId) => set((state) => ({ rooms: Object.fromEntries(Object.entries(state.rooms).filter(([id]) => id !== sessionId)) })),
}));

export { useLiveRoomStore };
