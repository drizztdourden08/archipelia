/* @layer core @kind logic */
import { KEEPER_EVERY_KIND } from '@drizztdourden08/archipelia-lobby-protocol';
import type { KeptTable } from './table.type';

const keeperOwns = ({ kinds }: KeptTable, kind: string): boolean => kinds.includes(KEEPER_EVERY_KIND) || kinds.includes(kind);

export { keeperOwns };
