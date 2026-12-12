/* @layer core @kind logic */
import type { SessionTemplate } from '@archipelia/model';
import { PASSWORD_RESET } from './password-reset-command.constants';

const passwordResetCommand = ({ host, server }: SessionTemplate): string | null =>
  (host.kind === 'local' && !server.passwordRef ? PASSWORD_RESET : null);

export { passwordResetCommand };
