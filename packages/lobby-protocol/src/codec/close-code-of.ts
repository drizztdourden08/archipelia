/* @layer protocol @kind logic */
import type { ErrorMessage } from '../messages/server.type';
import { PLAY_ERROR_RULES } from '../protocol/play-error-rules.constants';

const closeCodeOf = (error: ErrorMessage): number | null => (error.fatal ? PLAY_ERROR_RULES[error.code].close : null);

export { closeCodeOf };
