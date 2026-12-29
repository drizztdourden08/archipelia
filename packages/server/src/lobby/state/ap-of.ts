/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';

const apOf = ({ engine }: Lobby): string => {
  if (!engine) throw new Error('this lobby has no Archipelago engine');
  return engine.ap;
};

export { apOf };
