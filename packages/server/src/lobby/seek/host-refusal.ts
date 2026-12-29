/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyMember } from '@archipelia/model';
import { NOT_HOST } from '../race/race.constants';
import { HOST_SEEK_TYPES } from './seek.constants';
import type { SeekRequest } from './seek.type';

const hostRefusal = (member: LobbyMember, type: SeekRequest['type']): Failure | null => (HOST_SEEK_TYPES.includes(type) && member.host !== true ? NOT_HOST : null);

export { hostRefusal };
