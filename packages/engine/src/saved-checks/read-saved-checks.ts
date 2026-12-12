/* @layer core @kind logic */
import type { EngineRuntime, SavedChecks } from '@archipelia/model';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { runPython } from '../process/run-python';
import { apRoot } from '../runtime/ap-root';
import { savedChecksOf } from './saved-checks-of';
import { SAVED_CHECKS_SCRIPT, SAVED_CHECKS_SCRIPT_NAME } from './saved-checks-script.constants';

const readSavedChecks = async (runtime: EngineRuntime, save: string): Promise<SavedChecks[]> => {
  const dir = await mkdtemp(join(tmpdir(), 'archipelia-saved-checks-'));
  try {
    const script = join(dir, SAVED_CHECKS_SCRIPT_NAME);
    await writeFile(script, SAVED_CHECKS_SCRIPT, 'utf8');
    const { code, lines } = await runPython(runtime, { args: [script, '--save', save], cwd: apRoot(runtime) });
    const checks = savedChecksOf(lines);
    if (code !== 0 || !checks) throw new Error(`${SAVED_CHECKS_SCRIPT_NAME} exited ${code}: ${lines.slice(-5).join(' | ')}`);
    return checks;
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
};

export { readSavedChecks };
