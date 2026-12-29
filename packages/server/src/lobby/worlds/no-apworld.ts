/* @layer core @kind logic */
import type { ApworldRef, Failure } from '@drizztdourden08/archipelia-lobby-protocol';

const noApworld = ({ folder, version }: ApworldRef): Failure => ({
  code: 'setup-refused',
  field: 'setup',
  message: `This server needs the apworld ${folder} ${version} installed to run this race.`,
});

export { noApworld };
