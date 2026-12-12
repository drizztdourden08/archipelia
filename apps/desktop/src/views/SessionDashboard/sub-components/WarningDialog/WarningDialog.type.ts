/* @layer renderer-app @kind types */
import type { AnswerWarning, PendingWarning } from '../../behavior/warning.type';

type WarningDialogProps = { pending: PendingWarning | null; onAnswer: AnswerWarning };

export type { WarningDialogProps };
