/* @layer server @kind logic */
import { normalizePin } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import { openLobbyTransport, untrustedOf } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { KnownHosts, UntrustedHost } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { TEXT } from './join.constants';
import type { JoinReport } from './join.type';

type TrustOptions = {
  hosts: KnownHosts;
  trust: string | undefined;
  ask: ((host: UntrustedHost) => Promise<boolean>) | undefined;
  report: (event: JoinReport) => void;
};

const decide = async (host: UntrustedHost, { trust, ask, report }: TrustOptions): Promise<void> => {
  report({ event: 'certificate', host: host.host, port: host.port, sha256: host.sha256 });
  if (trust !== undefined) {
    if (normalizePin(trust) !== normalizePin(host.sha256)) throw new Error(TEXT.pinMismatch);
    return;
  }
  if (!ask) throw new Error(TEXT.noTty);
  if (!(await ask(host))) throw new Error(TEXT.notTrusted);
};

const connectTrusted = async (target: ServerTarget, options: TrustOptions) => {
  try {
    return await openLobbyTransport(target, options.hosts);
  } catch (error) {
    const host = untrustedOf(error);
    if (!host) throw error;
    await decide(host, options);
    await options.hosts.trust(host.host, host.port, host.sha256);
    return openLobbyTransport(target, options.hosts);
  }
};

export { connectTrusted };
