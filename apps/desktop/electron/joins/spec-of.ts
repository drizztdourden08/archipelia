/* @layer electron-main @kind logic */
import type { JoinSpec } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { JoinRecord } from './joins.type';

const specOf = (record: JoinRecord): JoinSpec => {
  const { world, yaml } = record;
  return {
    code: record.code,
    displayName: record.displayName,
    ...(record.token ? { token: record.token } : {}),
    slots: [{ name: record.slotName, game: record.game, yaml: { sha256: yaml.sha256, size: yaml.size } }],
    worlds: world
      ? [{ game: record.game, module: world.module, worldVersion: world.worldVersion, sha256: world.sha256, size: world.size, ...(world.attestation ? { attestation: world.attestation } : {}) }]
      : [],
  };
};

export { specOf };
