/* @layer core @kind logic */
import { buildPlayerYaml } from '@drizztdourden08/archipelia-client-kit';
import type { AdminHandler } from '../../admin.type';
import { adminParams } from '../../admin-params';
import { installedGameOf } from '../games/installed-game-of';
import { checkYamlText } from './check-yaml-text';
import { schemaOfGame } from './schema-of-game';
import { DEFAULT_SLOT_NAME } from './yaml.constants';

const yamlCalls: Record<string, AdminHandler> = {
  'yaml.template': async (deps, request) => {
    const params = adminParams(request);
    const world = await installedGameOf(deps, params.text('game'));
    const yaml = buildPlayerYaml({ game: world.game, slotName: params.maybeText('name') ?? DEFAULT_SLOT_NAME, schema: schemaOfGame(world.schema), withDefaults: true });
    return { yaml };
  },
  'yaml.check': async ({ tools }, request) => checkYamlText(adminParams(request).text('yaml'), await tools.installed()),
};

export { yamlCalls };
