/* @layer core @kind types */
import type { SlotEntry, WorldEntry } from '@drizztdourden08/archipelia-lobby-protocol';

type Wanted = { slots: readonly SlotEntry[]; worlds: readonly WorldEntry[] };

export type { Wanted };
