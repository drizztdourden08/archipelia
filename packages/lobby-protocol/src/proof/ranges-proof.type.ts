/* @layer protocol @kind types */
import type { BuildRange } from '../messages/proof.type';

type RangesChallenge = { id: string; nonce: string; ranges: BuildRange[] };

type ReadRange = (range: BuildRange) => Promise<Uint8Array>;

export type { RangesChallenge, ReadRange };
