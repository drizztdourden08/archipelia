/* @layer core @kind types */
import type { EngineRuntime } from '@archipelia/model';

type LobbyEngine = { runtime: EngineRuntime; hostOptions: Record<string, string> };

export type { LobbyEngine };
