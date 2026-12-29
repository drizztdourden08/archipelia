/* @layer protocol @kind logic */
import type { LobbyKind } from '../protocol/play.type';

const speaksToVersionOne = (kind: LobbyKind): boolean => kind.play === 'together' && kind.room === 'archipelago';

export { speaksToVersionOne };
