/* @layer core @kind types */
import type { LiveSend, PictureSend, RelaySend, RoundPhase, SeekVisibility } from '@drizztdourden08/archipelia-lobby-protocol';
import type { createLiveGate } from './create-live-gate';

type LiveGate = ReturnType<typeof createLiveGate>;

type LiveRequest = LiveSend | PictureSend | RelaySend;

type PlaceMove = { now: number; limited: boolean };

type Audience = { capability: string; except?: string; to?: string };

type LiveRole = 'hider' | 'seeker' | 'none';

type LiveRound = { phase: RoundPhase; roleOf: (member: string) => LiveRole; visibility: SeekVisibility };

export type { Audience, LiveGate, LiveRequest, LiveRole, LiveRound, PlaceMove };
