/* @layer core @kind logic */
import type { Endpoint, Session } from '@archipelia/model';
import { RIG_ROOM } from './testing.constants';

const resumedSession = (id: string, endpoint: Endpoint = RIG_ROOM): Session =>
  ({ id, status: 'hosting', createdAt: 0, endpoint }) as Session;

export { resumedSession };
