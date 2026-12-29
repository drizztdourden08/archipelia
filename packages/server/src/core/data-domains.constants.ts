/* @layer core @kind config */
import type { DataDomainDef } from '@drizztdourden08/brock-core/platform';
import { DOMAIN } from '@archipelia/model';

const DATA_DOMAINS: DataDomainDef[] = [
  { domain: DOMAIN.sessions, label: 'Sessions', dir: 'sessions', description: 'The saved sessions, the list of runs and the files of each run.', clearable: false },
  { domain: DOMAIN.presets, label: 'Presets', dir: 'presets', description: 'The option presets of each game.' },
  { domain: DOMAIN.servers, label: 'Saved servers', dir: 'servers', description: 'The remote servers sessions can host on.' },
  { domain: DOMAIN.games, label: 'Installed games', dir: 'games', description: 'What is known of each installed world; the worlds themselves live in the engine.', clearable: false, portable: false },
  { domain: DOMAIN.engine, label: 'Engine', dir: 'engine', description: 'The private Python and Archipelago. Rebuild it from the Engine page.', clearable: false, portable: false },
  { domain: DOMAIN.cache, label: 'Catalog cache', dir: 'cache', description: 'The downloaded games index, fetched again when it is cleared.', portable: false },
  { domain: DOMAIN.lobbies, label: 'Lobbies', dir: 'lobbies', description: 'The open lobbies, their members and the files players sent.', clearable: false, portable: false },
  { domain: DOMAIN.worlds, label: 'Worlds', dir: 'worlds', description: 'The world files that describe how each game plays in a lobby.', clearable: false, portable: false },
  { domain: DOMAIN.server, label: 'Server', dir: 'server', description: 'The lobby server settings and its admin token.', clearable: false, portable: false },
  { domain: DOMAIN.lobbyServers, label: 'Archipelia servers', dir: 'lobby-servers', description: 'The remote Archipelia servers whose lobbies this app manages. Their admin tokens stay in the vault.', portable: false },
  { domain: DOMAIN.joins, label: 'Joined sessions', dir: 'joins', description: 'The sessions this app joined as a player, with the token to come back and the files the host sent.', portable: false },
  { domain: DOMAIN.tools, label: 'Build tools', dir: 'tools', description: 'The tools Archipelia installed to build packages, such as Rust, and the installers it downloaded.', portable: false },
  { domain: DOMAIN.hostTools, label: 'Host tools', dir: 'host-tools', description: 'The pinned programs a game needs on the host to generate, such as the OOTRR randomizer, downloaded and checked on first use.', portable: false },
];

export { DATA_DOMAINS };
