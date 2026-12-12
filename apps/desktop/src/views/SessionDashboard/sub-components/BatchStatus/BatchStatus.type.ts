/* @layer renderer-app @kind types */
import type { BatchProgress } from '../../behavior/batch.type';

type BatchStatusProps = { progress: BatchProgress | null; onStop: () => void; onDismiss: () => void };

export type { BatchStatusProps };
