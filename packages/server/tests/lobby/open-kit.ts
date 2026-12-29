/* @layer tests @kind test */
import type { LobbyBrowseRequest, LobbyKind, LobbyOpen } from '@drizztdourden08/archipelia-lobby-protocol';

const gameOpens = (kind: LobbyKind, password?: string): LobbyOpen => ({
  type: 'lobby.open',
  protocol: { name: 'archipelia-lobby', versions: [1, 2] },
  lobby: { ...kind, name: 'Friday race', listed: true },
  setup: { game: { id: 'relic-of-the-past', version: '0.22.0' }, play: kind.play, options: [], facts: [] },
  access: password === undefined ? {} : { password },
});

const openRequest = (password?: string): LobbyOpen => gameOpens({ play: 'together', room: 'self' }, password);

const browseRequest: LobbyBrowseRequest = { type: 'lobby.browse', protocol: { name: 'archipelia-lobby', versions: [1, 2] } };

export { browseRequest, gameOpens, openRequest };
