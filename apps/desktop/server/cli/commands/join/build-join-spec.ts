/* @layer server @kind logic */
import type { JoinSpec, UploadFile } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { JoinArgs, WorldEntry, YamlEntry } from './join.type';

const upload = (kind: UploadFile['kind'], sha256: string, bytes: Uint8Array): UploadFile => ({ sha256, kind, bytes: () => Promise.resolve(bytes) });

const buildJoinSpec = (args: JoinArgs, yamls: readonly YamlEntry[], worlds: readonly WorldEntry[]): { spec: JoinSpec; uploads: UploadFile[] } => ({
  spec: {
    code: args.code,
    displayName: args.name ?? yamls[0]?.name ?? '',
    slots: yamls.map((yaml) => ({ name: yaml.name, game: yaml.game, yaml: { sha256: yaml.sha256, size: yaml.bytes.length } })),
    worlds: worlds.map((world) => ({ game: world.game, module: world.module, worldVersion: world.worldVersion, sha256: world.sha256, size: world.bytes.length })),
  },
  uploads: [
    ...yamls.map((yaml) => upload('yaml', yaml.sha256, yaml.bytes)),
    ...worlds.map((world) => upload('world', world.sha256, world.bytes)),
  ],
});

export { buildJoinSpec };
