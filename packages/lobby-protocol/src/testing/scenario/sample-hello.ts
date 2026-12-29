/* @layer testing @kind logic */
import { loadScenario } from './load-scenario';
import { resolvePlaceholders } from './resolve-placeholders';
import { sampleOf } from './sample-of';

const sampleHello = (): Record<string, unknown> => {
  const line = loadScenario('open-join').lines.find((candidate) => candidate.dir === 'c2s');
  if (line?.dir !== 'c2s' || !('msg' in line)) throw new Error('no hello');
  return resolvePlaceholders(line.msg, sampleOf) as Record<string, unknown>;
};

export { sampleHello };
