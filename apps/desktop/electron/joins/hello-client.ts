/* @layer electron-main @kind logic */
import type { ClientInfo } from '@drizztdourden08/archipelia-lobby-protocol';
import type { JoinRecord } from './joins.type';

const helloClient = (record: JoinRecord, client: ClientInfo): ClientInfo => {
  const attestation = record.world?.attestation;
  return attestation ? { ...client, id: attestation.client, name: attestation.name } : client;
};

export { helloClient };
