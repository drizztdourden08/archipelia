/* @layer core @kind logic */
import type { PlaceFound } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { roundMode } from './round-mode';
import { seekOf } from './seek-of';
import type { SeekRequest } from './seek.type';

const foundNews = (lobby: Lobby, seeker: string, message: SeekRequest): PlaceFound[] => {
  const { round } = seekOf(lobby);
  if (message.type !== 'seek.found' || !round || round.number !== message.round || roundMode(round) !== 'seal') return [];
  const { hider } = message;
  const found = round.claims.find((claim) => claim.seeker === seeker && claim.hider === hider && claim.answer === true && claim.place === message.place);
  return found?.place === undefined ? [] : [{ type: 'place.found', round: round.number, hider, place: found.place }];
};

export { foundNews };
