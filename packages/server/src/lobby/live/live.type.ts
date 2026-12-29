/* @layer core @kind types */
import type { LiveSend, PictureSend, RoundPhase, SeekVisibility } from '@drizztdourden08/archipelia-lobby-protocol';
import type { createLiveGate } from './create-live-gate';

type LiveGate = ReturnType<typeof createLiveGate>;

type LiveRequest = LiveSend | PictureSend;

type LiveRole = 'hider' | 'seeker' | 'none';

type LiveRound = { phase: RoundPhase; roleOf: (member: string) => LiveRole; visibility: SeekVisibility };

export type { LiveGate, LiveRequest, LiveRole, LiveRound };
