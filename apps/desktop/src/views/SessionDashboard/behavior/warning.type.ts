/* @layer renderer-app @kind types */
import type { ConsoleCommand } from '@archipelia/sessions/console-commands';

type PendingWarning = { command: ConsoleCommand; line: string; resolve: (confirmed: boolean) => void };

type AskWarning = (command: ConsoleCommand, line: string) => Promise<boolean>;

type AnswerWarning = (confirmed: boolean, dontAskAgain: boolean) => void;

export type { AnswerWarning, AskWarning, PendingWarning };
