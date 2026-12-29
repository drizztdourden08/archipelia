/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';

const seekPlayers = ({ members }: Lobby): string[] => members.filter((member) => member.admission === 'approved').map((member) => member.id);

export { seekPlayers };
