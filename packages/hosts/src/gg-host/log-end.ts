/* @layer core @kind logic */
import type { GgClient } from '../archipelago-gg/client.type';
import { MISSING_LOG } from './log-poller.constants';

const logEnd = async (client: GgClient, room: string) => {
  const { text, offset } = await client.log(room);
  return MISSING_LOG.test(text) ? 0 : offset;
};

export { logEnd };
