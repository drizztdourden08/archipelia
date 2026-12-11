/* @layer server @kind logic */
import { normalizePin } from '@drizztdourden08/archipelia-lobby-protocol';
import type { ServerTarget } from '@drizztdourden08/archipelia-lobby-protocol';
import { changedOf, openLobbyTransport, untrustedOf } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { ChangedHost, UntrustedHost } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { TEXT } from './join.constants';
import type { TrustOptions } from './join.type';

const decide = async (host: UntrustedHost, { trust, ask, report }: TrustOptions): Promise<void> => {
  report({ event: 'certificate', host: host.host, port: host.port, sha256: host.sha256 });
  if (trust !== undefined) {
    if (normalizePin(trust) !== normalizePin(host.sha256)) throw new Error(TEXT.pinMismatch);
    return;
  }
  if (!ask) throw new Error(TEXT.noTty);
  if (!(await ask(host))) throw new Error(TEXT.notTrusted);
};

const replacePin = async (target: ServerTarget, changed: ChangedHost, error: unknown, options: TrustOptions) => {
  if (options.trust === undefined) throw error;
  options.report({ event: 'certificate', host: changed.host, port: changed.port, sha256: changed.sha256 });
  if (normalizePin(options.trust) !== normalizePin(changed.sha256)) throw new Error(TEXT.pinMismatch);
  await options.hosts.trust(changed.host, changed.port, changed.sha256);
  return openLobbyTransport(target, options.hosts);
};

const connectTrusted = async (target: ServerTarget, options: TrustOptions) => {
  try {
    return await openLobbyTransport(target, options.hosts);
  } catch (error) {
    const changed = changedOf(error);
    if (changed) return replacePin(target, changed, error, options);
    const host = untrustedOf(error);
    if (!host) throw error;
    await decide(host, options);
    await options.hosts.trust(host.host, host.port, host.sha256);
    return openLobbyTransport(target, options.hosts);
  }
};

export { connectTrusted };
