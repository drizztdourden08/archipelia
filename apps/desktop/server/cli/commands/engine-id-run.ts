/* @layer server @kind logic */
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { adminFirst } from '../target/admin-first';

const engineIdRun = (verb: 'switch' | 'remove'): CommandSpec['run'] => async (context) => {
  const id = context.words[0];
  if (!id) {
    context.err(`Name the engine: engine ${verb} <id>. The ids are in engine list.`);
    return EXIT.usage;
  }
  await adminFirst(
    context,
    (client) => client.call(`engine.${verb}`, { id }),
    (core) => (verb === 'switch' ? core.engine.switchTo(id) : core.engine.remove(id)),
  );
  return emitResult(context, { id, done: verb }, () => context.out(verb === 'switch' ? `Engine ${id} is now active.` : `Engine ${id} is removed.`));
};

export { engineIdRun };
