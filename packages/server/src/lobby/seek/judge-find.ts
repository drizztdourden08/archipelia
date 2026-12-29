/* @layer core @kind logic */
import type { LobbyRound } from '@archipelia/model';

const judgeFind = ({ reveals }: LobbyRound, hider: string, place: string | undefined): boolean =>
  place !== undefined && reveals.some((reveal) => reveal.member === hider && reveal.place === place);

export { judgeFind };
