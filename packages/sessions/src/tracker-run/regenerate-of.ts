/* @layer core @kind logic */
import type { TrackerStart } from '@archipelia/engine';
import { seedOfLog } from '../tracker/seed-of-log';
import type { ServiceDeps } from '../service/service-deps.type';
import type { TrackedSession, TrackerEngine } from './tracker-run.type';

const regenerateOf = async ({ files }: ServiceDeps, session: TrackedSession, { complete, hostOptions }: TrackerEngine): Promise<TrackerStart['regenerate']> => {
  const { generator } = session.snapshot;
  if (!complete || generator.race) return undefined;
  const players = `${session.id}/players`;
  const seed = seedOfLog(await files.readText(`${session.id}/${session.output.generateLog}`));
  if (!seed || !(await files.exists(players))) return undefined;
  return { playersDir: files.path(players), seed, spoiler: generator.spoiler, skipBalancing: !generator.progressionBalancing, options: hostOptions };
};

export { regenerateOf };
