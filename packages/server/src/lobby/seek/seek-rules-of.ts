/* @layer core @kind logic */
import { FIND_RANGE_OPTION, HIDER_MOVES_OPTION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyRound } from '@archipelia/model';

const seekRulesOf = ({ setup }: Lobby): Pick<LobbyRound, 'hiderMoves' | 'findRange'> => {
  const valueOf = (name: string) => setup?.options.find((option) => option.name === name)?.value;
  const range = valueOf(FIND_RANGE_OPTION);
  return {
    ...(valueOf(HIDER_MOVES_OPTION) === true ? { hiderMoves: true } : {}),
    ...(typeof range === 'number' && range >= 0 ? { findRange: range } : {}),
  };
};

export { seekRulesOf };
