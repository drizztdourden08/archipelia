/* @layer core @kind types */
import type { LiveRoomPhase } from './live-room.type';

type PasswordNeed = 'none' | 'given' | 'ask';

type PasswordView = { sessionId: string | null; phase: LiveRoomPhase; passwordRequired: boolean; passwordRefused?: boolean };

export type { PasswordNeed, PasswordView };
