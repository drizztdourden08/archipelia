/* @layer server @kind config */
import type { EngineAction } from './up.type';

const ENGINE_WORDS: Record<EngineAction['action'], string> = { use: 'use the active engine', switch: 'switch to', install: 'install' };

export { ENGINE_WORDS };
