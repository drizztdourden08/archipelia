/* @layer core @kind logic */
import { join, relative } from 'node:path';
import type { EngineRuntime } from '@archipelia/model';

const moved = (runtime: EngineRuntime, dir: string, path: string) => join(dir, relative(runtime.root, path));

const overlayRuntime = (runtime: EngineRuntime, dir: string): EngineRuntime =>
  ({ ...runtime, root: dir, generate: moved(runtime, dir, runtime.generate), multiServer: moved(runtime, dir, runtime.multiServer) });

export { overlayRuntime };
