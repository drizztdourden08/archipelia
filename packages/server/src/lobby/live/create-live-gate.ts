/* @layer core @kind logic */
import { LIVE_FRAMES_PER_SECOND, LIVE_WINDOW_MS, PICTURE_MIN_INTERVAL_MS, RELAY_BURST_BYTES, RELAY_BYTES_PER_SECOND } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberRef } from '../lobby-service.type';
import { createPlaceMoves } from './create-place-moves';
import type { PlaceMove } from './live.type';

const createLiveGate = () => {
  const frames = new Map<string, number[]>();
  const places = new Map<string, string>();
  const moveAllowed = createPlaceMoves();
  const pictures = new Map<string, number>();
  const budgets = new Map<string, { bytes: number; at: number }>();
  const keyOf = ({ lobbyId, memberId }: MemberRef) => `${lobbyId}/${memberId}`;

  const frame = (ref: MemberRef, now: number): boolean => {
    const key = keyOf(ref);
    const kept = (frames.get(key) ?? []).filter((at) => now - at < LIVE_WINDOW_MS);
    if (kept.length >= LIVE_FRAMES_PER_SECOND) return false;
    frames.set(key, [...kept, now]);
    return true;
  };

  const picture = (ref: MemberRef, now: number): boolean => {
    const key = keyOf(ref);
    const last = pictures.get(key);
    if (last !== undefined && now - last < PICTURE_MIN_INTERVAL_MS) return false;
    pictures.set(key, now);
    return true;
  };

  const spend = (ref: MemberRef, bytes: number, now: number): boolean => {
    const key = keyOf(ref);
    const last = budgets.get(key) ?? { bytes: RELAY_BURST_BYTES, at: now };
    const left = Math.min(RELAY_BURST_BYTES, last.bytes + ((now - last.at) * RELAY_BYTES_PER_SECOND) / LIVE_WINDOW_MS);
    const allowed = bytes <= left;
    budgets.set(key, { bytes: allowed ? left - bytes : left, at: now });
    return allowed;
  };

  const moveTo = (ref: MemberRef, place: string | undefined, { now, limited }: PlaceMove): boolean => {
    const key = keyOf(ref);
    if (place === undefined || places.get(key) === place) return true;
    if (limited && !moveAllowed(key, place, now)) return false;
    places.set(key, place);
    return true;
  };

  const placeOf = (ref: MemberRef): string | undefined => places.get(keyOf(ref));

  const forget = (ref: MemberRef): void => {
    const key = keyOf(ref);
    frames.delete(key);
    places.delete(key);
    pictures.delete(key);
    budgets.delete(key);
  };

  return { frame, picture, spend, moveTo, placeOf, forget };
};

export { createLiveGate };
