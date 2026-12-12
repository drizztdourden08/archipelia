/* @layer renderer-app @kind types */
import type { ReactNode } from 'react';
import type { IconName } from '@drizztdourden08/tessera/primitives';

type LobbyStageCode = { section: string; label: string; value: string; copyLabel?: string; icon?: IconName };

type CodeGroup = { section: string; codes: LobbyStageCode[] };

type LobbyStageMeta = { icon: IconName; text: string };

type LobbyStageFact = { label: string; value: string };

type LobbyStageGames = { label: string; values: readonly string[] };

type LobbyStageConfig = {
  label: string;
  facts: readonly LobbyStageFact[];
  games?: LobbyStageGames;
  editLabel?: string;
  onEdit?: () => void;
  locked?: string;
};

type LobbyStageProps = {
  title: string;
  chips?: ReactNode;
  meta?: readonly LobbyStageMeta[];
  actions?: ReactNode;
  codes?: readonly LobbyStageCode[];
  note?: ReactNode;
  config?: LobbyStageConfig;
  children: ReactNode;
};

export type { CodeGroup, LobbyStageCode, LobbyStageConfig, LobbyStageFact, LobbyStageGames, LobbyStageMeta, LobbyStageProps };
