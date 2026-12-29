/* @layer core @kind logic */
import type { EngineRef } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';

const engineRef = ({ engine }: Lobby): { engine?: EngineRef } => (engine ? { engine: { ap: engine.ap } } : {});

export { engineRef };
