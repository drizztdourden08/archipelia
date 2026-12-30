/* @layer core @kind logic */
import type { LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';

const allowsUnlisted = ({ play, room }: Pick<LobbyOpen['lobby'], 'play' | 'room'>) => room !== 'archipelago' || play !== 'together';

export { allowsUnlisted };
