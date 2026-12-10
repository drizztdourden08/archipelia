/* @layer server @kind logic */
import type { EngineOverview } from '../engine.type';
import type { EngineAction } from './up.type';

const planEngine = (overview: EngineOverview, wanted: string | undefined): EngineAction => {
  const active = overview.installed.find((engine) => engine.id === overview.active?.id);
  if (wanted === undefined) {
    if (!active) throw new Error('No engine is installed. Add engine: "<version>" to the file, such as engine: "0.6.8".');
    return { action: 'use', ap: active.ap, id: active.id };
  }
  const found = overview.installed.find((engine) => engine.ap === wanted);
  if (!found) return { action: 'install', ap: wanted };
  return { action: found.id === active?.id ? 'use' : 'switch', ap: wanted, id: found.id };
};

export { planEngine };
