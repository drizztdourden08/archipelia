/* @layer core @kind logic */
import { LIVE_FRAMES_PER_SECOND, LIVE_WINDOW_MS, PICTURE_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberRef } from '../lobby-service.type';

const createLiveGate = () => {
  const frames = new Map<string, number[]>();
  const places = new Map<string, string>();
  const pictures = new Map<string, number>();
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

  const moveTo = (ref: MemberRef, place: string | undefined): void => {
    if (place !== undefined) places.set(keyOf(ref), place);
  };

  const placeOf = (ref: MemberRef): string | undefined => places.get(keyOf(ref));

  const forget = (ref: MemberRef): void => {
    const key = keyOf(ref);
    frames.delete(key);
    places.delete(key);
    pictures.delete(key);
  };

  return { frame, picture, moveTo, placeOf, forget };
};

export { createLiveGate };
