/* @layer server @kind logic */
import type { InstalledGame } from '@archipelia/model';
import type { GameRow } from './games.type';

const gameRowOf = ({ apworld, game, version, source }: InstalledGame): GameRow => ({ apworld, game, version, source });

export { gameRowOf };
