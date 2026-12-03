/* @layer tests @kind helper */
import type { ServerEntry, ServerSettings } from '@archipelia/model';
import { createRemoteHost } from '../src';
import type { createFakeSsh } from './fake-ssh-session';

const server: ServerSettings = { hintCost: 10, releaseMode: 'auto', collectMode: 'auto', remainingMode: 'goal', autoShutdownMinutes: 0 };

const entry: ServerEntry = {
  id: 'srv', label: 'Box', host: 'box.example', port: 22, gamePort: 38281, apPath: '/srv/ap',
  auth: { kind: 'ssh-key', username: 'ap', keyPath: 'k' },
};

const hostWith = (fake: ReturnType<typeof createFakeSsh>) =>
  createRemoteHost({ entry, credentials: { privateKey: Buffer.from('k') }, onHostKey: () => true, connect: fake.connect, hostingTimeoutMs: 500, stopWaitSeconds: 1 });

export { entry, hostWith, server };
