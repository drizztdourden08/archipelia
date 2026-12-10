/* @layer protocol @kind logic */
import type { ClientInfo } from '../../messages/hello.type';
import type { JoinSpec } from './join.type';

const helloClient = (spec: JoinSpec, client: ClientInfo): ClientInfo => {
  const attestation = spec.worlds[0]?.attestation;
  return attestation ? { ...client, id: attestation.client, name: attestation.name } : client;
};

export { helloClient };
