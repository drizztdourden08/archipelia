/* @layer renderer-app @kind types */
import type { LobbyStageCode, LobbyStageConfig } from '../../LobbyStage.type';

type StageSideProps = { codes: readonly LobbyStageCode[]; config?: LobbyStageConfig };

export type { StageSideProps };
