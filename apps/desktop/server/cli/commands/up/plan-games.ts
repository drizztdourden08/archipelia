/* @layer server @kind logic */
import { basename, extname } from 'node:path';
import type { GameWish } from '../../multiworld/multiworld.type';
import type { GameAction, InstalledRow } from './up.type';

const labelOf = (wish: GameWish): string => (wish.kind === 'file' ? basename(wish.path) : `${wish.apworld}${wish.version ? ` ${wish.version}` : ''}`);

const fileId = (path: string): string => basename(path, extname(path)).toLowerCase();

const isInstalled = (wish: GameWish, installed: readonly InstalledRow[]): boolean =>
  wish.kind === 'file'
    ? installed.some((row) => row.apworld.toLowerCase() === fileId(wish.path))
    : installed.some((row) => row.apworld === wish.apworld && (wish.version === undefined || row.version === wish.version));

const planGames = (wishes: readonly GameWish[], installed: readonly InstalledRow[]): GameAction[] =>
  wishes.map((wish) => {
    return { action: isInstalled(wish, installed) ? 'have' : 'install', wish, label: labelOf(wish) };
  });

export { planGames };
