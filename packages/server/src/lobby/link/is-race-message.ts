/* @layer core @kind logic */
import type { ClientMessage, PlayClientMessage, TimePing } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceRequest } from '../race/race.type';
import { RACE_MESSAGE_TYPES } from './link.constants';

const isRaceMessage = (message: ClientMessage | PlayClientMessage): message is RaceRequest | TimePing =>
  RACE_MESSAGE_TYPES.includes(message.type);

export { isRaceMessage };
