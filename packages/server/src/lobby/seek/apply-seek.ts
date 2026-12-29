/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { NOT_HOST } from '../race/race.constants';
import { answerClaim } from './answer-claim';
import { beginRound } from './begin-round';
import { claimFound } from './claim-found';
import { commitPlace } from './commit-place';
import { endRound } from './end-round';
import { revealPlace } from './reveal-place';
import type { SeekStep } from './seek.type';

const applySeek = (draft: Lobby, member: LobbyMember, { message, now, commitment }: SeekStep): Failure | null => {
  switch (message.type) {
    case 'round.begin':
      return member.host === true ? beginRound(draft, message, now) : NOT_HOST;
    case 'round.end':
      return member.host === true ? endRound(draft, now) : NOT_HOST;
    case 'place.commit':
      return commitPlace(draft, member, message, now);
    case 'place.reveal':
      return revealPlace(draft, member, message, { commitment, now });
    case 'seek.found':
      return claimFound(draft, member, message, now);
    case 'seek.answer':
      return answerClaim(draft, member, message, now);
  }
};

export { applySeek };
