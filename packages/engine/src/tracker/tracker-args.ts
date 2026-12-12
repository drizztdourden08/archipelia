/* @layer core @kind logic */
import type { TrackerStart } from './tracker.type';

const trackerArgs = (script: string, { zip, regenerate }: TrackerStart): string[] => {
  if (!regenerate) return [script, '--zip', zip];
  const { playersDir, seed, spoiler, skipBalancing } = regenerate;
  return [
    script, '--zip', zip, '--players', playersDir, '--seed', seed, '--spoiler', String(spoiler),
    ...(skipBalancing ? ['--skip-balancing'] : []),
  ];
};

export { trackerArgs };
