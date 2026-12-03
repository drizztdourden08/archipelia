/* @layer core @kind logic */
import type { RoomPassword } from './reapply-password.type';
import { GG_RESUME_TEXT } from './gg-resume.constants';
import { PASSWORD_SET } from './room-password.constants';
import { passwordCommand } from './room-password';
import { waitForLine } from './wait-for-line';

const reapplyPassword = async ({ client, lines, room, password, timeoutMs }: RoomPassword) => {
  const since = Date.now();
  await client.command(room, passwordCommand(password));
  await waitForLine(lines, { pattern: PASSWORD_SET, timeoutMs, what: GG_RESUME_TEXT.password, since });
};

export { reapplyPassword };
