/* @layer core @kind logic */
import type { LobbyRound } from '@archipelia/model';

const allRevealed = ({ commits, reveals }: LobbyRound): boolean => commits.every(({ member }) => reveals.some((reveal) => reveal.member === member));

export { allRevealed };
