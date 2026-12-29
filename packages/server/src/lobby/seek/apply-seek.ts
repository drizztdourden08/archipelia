/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';
import { answerClaim } from './answer-claim';
import { beginRound } from './begin-round';
import { claimFound } from './claim-found';
import { commitPlace } from './commit-place';
import { endRound } from './end-round';
import { hostRefusal } from './host-refusal';
import { modeRefusal } from './mode-refusal';
import { revealPlace } from './reveal-place';
import { sealPlace } from './seal-place';
import type { SeekStep } from './seek.type';

const applyMove = (draft: Lobby, member: LobbyMember, step: SeekStep): Failure | null => {
  const { message, now, commitment } = step;
  switch (message.type) {
    case 'round.begin':
      return beginRound(draft, message, step);
    case 'round.end':
      return endRound(draft, now);
    case 'place.commit':
      return commitPlace(draft, member, message, now);
    case 'place.reveal':
      return revealPlace(draft, member, message, { commitment, now });
    case 'place.seal':
      return sealPlace(draft, member, message, now);
    case 'seek.found':
      return claimFound(draft, member, message, now);
    case 'seek.answer':
      return answerClaim(draft, member, message, now);
  }
};

const applySeek = (draft: Lobby, member: LobbyMember, step: SeekStep): Failure | null =>
  hostRefusal(member, step.message.type) ?? modeRefusal(draft, step.message.type) ?? applyMove(draft, member, step);

export { applySeek };
