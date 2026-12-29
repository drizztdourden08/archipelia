/* @layer core @kind logic */
import type { PlaceFound } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyRound } from '@archipelia/model';
import { roundMode } from './round-mode';
import { seekOf } from './seek-of';
import type { SeekRequest } from './seek.type';

const sealedPlace = (round: LobbyRound, seeker: string, hider: string): string | undefined => {
  const found = round.claims.some((claim) => claim.seeker === seeker && claim.hider === hider && claim.answer === true);
  return found ? round.reveals.find((reveal) => reveal.member === hider)?.place : undefined;
};

const foundNews = (lobby: Lobby, seeker: string, message: SeekRequest): PlaceFound[] => {
  const { round } = seekOf(lobby);
  if (message.type !== 'seek.found' || !round || round.number !== message.round || roundMode(round) !== 'seal') return [];
  const place = sealedPlace(round, seeker, message.hider);
  return place === undefined ? [] : [{ type: 'place.found', round: round.number, hider: message.hider, place }];
};

export { foundNews };
