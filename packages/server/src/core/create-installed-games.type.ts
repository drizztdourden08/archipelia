/* @layer core @kind types */
import type { EngineRuntime } from '@archipelia/model';

type InstalledGamesDeps = { runtime: () => Promise<EngineRuntime>; installed: () => Promise<string[]> };

export type { InstalledGamesDeps };
