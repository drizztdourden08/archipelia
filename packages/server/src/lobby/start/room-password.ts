/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';

const roomPassword = (lobby: Lobby): string | undefined => lobby.options.server.passwordRef || undefined;

export { roomPassword };
