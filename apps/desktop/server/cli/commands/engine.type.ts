/* @layer server @kind types */
import type { Core } from '@archipelia/server';

type EngineOverview = Awaited<ReturnType<Core['engine']['overview']>>;

export type { EngineOverview };
