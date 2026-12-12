/* @layer core @kind logic */
import type { Session } from '@archipelia/model';
import { passwordResetCommand } from './password-reset-command';
import type { LiveSession } from './service-deps.type';

const resetRoomPassword = async (entry: LiveSession | undefined, { snapshot }: Session): Promise<void> => {
  const command = passwordResetCommand(snapshot);
  if (!entry || !command) return;
  await entry.host.command(command).catch(() => undefined);
};

export { resetRoomPassword };
