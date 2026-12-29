/* @layer protocol @kind logic */
import { negotiateProtocol } from '../lobby/negotiate-protocol';
import { isRecord } from '../validate/is-record';

const protocolVersionOf = (message: Record<string, unknown>, fallback: number): number => {
  const { protocol } = message;
  if (!isRecord(protocol)) return fallback;
  if (typeof protocol.version === 'number') return protocol.version;
  if (!Array.isArray(protocol.versions)) return fallback;
  const offered = protocol.versions.filter((entry): entry is number => typeof entry === 'number');
  const negotiated = negotiateProtocol(offered);
  return negotiated.ok ? negotiated.version : fallback;
};

export { protocolVersionOf };
