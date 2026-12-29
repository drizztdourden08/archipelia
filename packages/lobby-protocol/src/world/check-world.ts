/* @layer protocol @kind logic */
import type { ArchipeliaWorld } from '../messages/world.type';
import { ARCHIPELIA_WORLD_SCHEMA } from '../schemas/world-schema';
import { validateSchema } from '../validate/validate-schema';
import { worldProblems } from './world-problems';
import type { WorldCheck } from './world.type';

const checkWorld = (value: unknown): WorldCheck => {
  const shapeProblems = validateSchema(ARCHIPELIA_WORLD_SCHEMA, value);
  if (shapeProblems.length > 0) return { ok: false, problems: shapeProblems };
  const world = value as ArchipeliaWorld;
  const problems = worldProblems(world);
  return problems.length > 0 ? { ok: false, problems } : { ok: true, world };
};

export { checkWorld };
