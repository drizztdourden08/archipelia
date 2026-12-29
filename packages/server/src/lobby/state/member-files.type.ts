/* @layer core @kind types */
import type { PlayUploadKind } from '@drizztdourden08/archipelia-lobby-protocol';

type MemberFile = { sha256: string; size: number; kind: PlayUploadKind };

export type { MemberFile };
