/* @layer server @kind logic */
import { currentTarget } from '@archipelia/engine';
import type { EngineChoice } from '@archipelia/model';
import { chooseEngine } from '@archipelia/server';
import type { Core } from '@archipelia/server';

const engineChoice = (core: Core, version: string, python: string): Promise<EngineChoice> =>
  chooseEngine(currentTarget(), async () => (await core.engine.overview()).feed, version, python);

export { engineChoice };
