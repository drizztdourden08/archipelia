/* @layer server @kind logic */
import { basename } from 'node:path';
import type { GameWish } from '../../multiworld/multiworld.type';
import type { GameAction, InstalledRow } from './up.type';

const labelOf = (wish: GameWish): string => (wish.kind === 'file' ? basename(wish.path) : `${wish.apworld}${wish.version ? ` ${wish.version}` : ''}`);

const planGames = (wishes: readonly GameWish[], installed: readonly InstalledRow[]): GameAction[] =>
  wishes.map((wish) => {
    const have = wish.kind === 'catalog' && installed.some((row) => row.apworld === wish.apworld && (wish.version === undefined || row.version === wish.version));
    return { action: have ? 'have' : 'install', wish, label: labelOf(wish) };
  });

export { planGames };
