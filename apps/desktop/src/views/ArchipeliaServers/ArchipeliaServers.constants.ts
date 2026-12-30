/* @layer renderer-app @kind config */
import type { SettingsOption } from '@drizztdourden08/tessera/composites';
import type { NetworkMode } from '@archipelia/server/network';
import type { LanMatch, ServerDraft } from './ArchipeliaServers.type';

const MODE_OPTIONS: SettingsOption[] = [
  { value: 'lan', label: 'LAN only', hint: 'Computers on your network find this server by themselves. Nothing is opened on the router.' },
  { value: 'lan-and-internet', label: 'LAN and internet', hint: 'Also asks the router to open the ports. It needs a router that allows it.' },
  { value: 'off', label: 'Off', hint: 'Private: only this computer can reach the lobby server. Nothing is announced and no router port is opened.' },
];

const ACCESS_OPTIONS: SettingsOption[] = [
  { value: 'closed', label: 'Nobody' },
  { value: 'local', label: 'This computer' },
  { value: 'anybody', label: 'Anybody' },
  { value: 'password', label: 'Anybody with the password' },
];

const ACCESS_TEXT = {
  section: 'Games',
  mode: { title: 'Who may open a lobby', description: 'Lets a game open its own lobby on this server, for a race, hide and seek or playing together.' },
  password: { title: 'Password', unset: 'The choice applies once you save a password.', set: 'A password is set. Type a new one to replace it.', save: 'Save password' },
} as const;

const EMPTY_DRAFT: ServerDraft = { label: '', url: '', token: '', pin: '' };

const MODE_VALUES: readonly NetworkMode[] = ['lan', 'lan-and-internet', 'off'];

const NO_PIN = 'None. The connection is plain, or the certificate is one your computer trusts.';

const FORM_TEXT = {
  label: { title: 'Label', description: 'How the server is named in lists.', hint: 'Any name you like.' },
  url: { title: 'Address', description: 'Where the server listens, such as wss://play.example.net:38290.', hint: 'Use wss:// for another computer. ws:// works for this computer only, so the token never travels in clear.' },
  token: { title: 'Admin token', description: 'The secret the server made at its first start.', hint: 'Stored in the vault, never in the settings.' },
  pin: { title: 'Certificate pin', description: 'The SHA-256 fingerprint of the server certificate.', hint: 'Leave it empty and test the server: the fingerprint is shown for you to trust.' },
} as const;

const NETWORK_TEXT = {
  mode: { title: 'Network mode', description: 'Who can find and reach the lobby server on this computer.', hint: 'There is no relay: reaching players over the internet is your own setup.' },
  lookup: {
    title: 'Look up my public address',
    description: 'Asks a public web service which address the internet sees, to tell whether your connection is shared with other customers.',
    hint: 'Used only in the mode LAN and internet. Off sends nothing.',
  },
} as const;

const REACH_TEXT = {
  noRouterRequest: 'Not asked for in this mode.',
  waitingRouter: 'Waiting for the router.',
  noLookup: 'Not used in this mode.',
  tlsOff: 'Off. The lobby is LAN-only until the server has TLS.',
  tlsOn: 'On',
  homeOnly: 'Home network only',
  advertised: 'Yes, other computers on your network can see it.',
  notAdvertised: 'No.',
  notAdvertisedOff: 'No, the mode is Off.',
  notAdvertisedAutomated: 'No, this launch is automated.',
} as const;

const NETWORK_WIDGET_ID = 'network';

const NETWORK_WIDGET_TEXT = {
  server: 'Lobby server on this computer',
  open: 'This computer is open to your network. Stop closes it.',
  stop: 'Stop',
  reach: 'Reach',
  session: 'This session',
  summary: 'Open the Network widget',
} as const;

const LAN_TEXT = {
  empty: 'No server found on your network. Servers announce themselves when their mode is LAN only or LAN and internet.',
  same: 'Same version as your engine',
  different: 'Another Archipelago version',
  unknown: 'You have no engine yet',
  none: 'No Archipelago on this server',
  self: 'This computer',
  open: 'Open lobbies',
  closed: 'No open lobby',
} as const;

const MATCH_LABEL: Record<LanMatch, string> = { same: LAN_TEXT.same, different: LAN_TEXT.different, unknown: LAN_TEXT.unknown, none: LAN_TEXT.none };

const FAILURE = {
  apply: 'Could not change the network mode.',
  save: 'Could not save the server.',
  test: 'Could not test the server.',
  remove: 'Could not remove the server.',
  rename: 'Could not rename the server.',
  token: 'Could not store the admin token.',
  accessRead: 'Could not read who may open a lobby.',
  accessSave: 'Could not change who may open a lobby.',
  trust: 'Could not trust the certificate.',
} as const;

const LIST_WIDTH = { initial: 400, min: 320, max: 560 } as const;

const NO_SERVER = 'Pick This computer, a remote server, or add a remote server to manage its lobbies here.';

const REMOTE_EMPTY = 'No remote server yet. Add one to manage its lobbies from here.';

const PROBLEM = {
  label: 'Give the server a label.',
  token: 'Enter the admin token of the server.',
  pin: 'The pin is 64 hexadecimal digits, with or without colons.',
} as const;

export { ACCESS_OPTIONS, ACCESS_TEXT, EMPTY_DRAFT, FAILURE, FORM_TEXT, LAN_TEXT, LIST_WIDTH, MATCH_LABEL, MODE_OPTIONS, MODE_VALUES, NETWORK_TEXT, NETWORK_WIDGET_ID, NETWORK_WIDGET_TEXT, NO_PIN, NO_SERVER, PROBLEM, REACH_TEXT, REMOTE_EMPTY };
