/* @layer core @kind logic */
import type { ClientMessage, PlayClientMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { MemberRef } from '../lobby-service.type';
import { answerMember } from './answer-member';
import { answerRace } from './answer-race';
import { isRaceMessage } from './is-race-message';
import type { Conversation } from './link.type';

const answerJoined = (conversation: Conversation, ref: MemberRef, message: ClientMessage | PlayClientMessage) =>
  isRaceMessage(message) ? answerRace(conversation, ref, message) : answerMember(conversation, ref, message as ClientMessage);

export { answerJoined };
