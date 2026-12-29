/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import type { KeptTable } from './table.type';

const keeperOf = ({ members }: Lobby, { keeper }: KeptTable): string | undefined => {
  const named = members.find((member) => member.id === keeper && member.admission === 'approved');
  return (named ?? members.find((member) => member.host === true))?.id;
};

export { keeperOf };
