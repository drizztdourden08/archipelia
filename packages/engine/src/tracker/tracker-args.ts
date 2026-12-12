/* @layer core @kind logic */
import type { TrackerStart } from './tracker.type';

const trackerArgs = (script: string, { zip, regenerate }: TrackerStart): string[] => {
  if (!regenerate) return [script, '--zip', zip];
  const { playersDir, seed, spoiler, skipBalancing, options = {} } = regenerate;
  return [
    script, '--zip', zip, '--players', playersDir, '--seed', seed, '--spoiler', String(spoiler),
    ...(skipBalancing ? ['--skip-balancing'] : []),
    ...(Object.keys(options).length > 0 ? ['--options', JSON.stringify(options)] : []),
  ];
};

export { trackerArgs };
