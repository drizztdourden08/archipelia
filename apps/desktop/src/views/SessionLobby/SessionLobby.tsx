/* @layer renderer-app @kind component */
import { useId } from 'react';
import { Text } from '@drizztdourden08/tessera/primitives';
import { configFacts, countLabel, stageGames } from '../../stage';
import { openSessionEditor } from '../../hooks/open-session-editor';
import { useConnectedCount } from '../../hooks/useConnectedCount';
import { useLocalServerStatus } from '../../hooks/useLocalServerStatus';
import { useServerPlace } from '../../hooks/useServerPlace';
import { LOBBY_SCREEN } from './SessionLobby.constants';
import type { SessionLobbyProps } from './SessionLobby.type';
import { lobbyCodes } from './behavior/lobby-codes';
import { useLobbyScreen } from './behavior/useLobbyScreen';
import { LobbyNotices } from './sub-components/LobbyNotices';
import { SeatsPane } from './sub-components/SeatsPane';
import { StageActions } from './sub-components/StageActions';
import { StageChips } from './sub-components/StageChips';
import './SessionLobby.css';

const SessionLobby = ({ tab, saved, children }: SessionLobbyProps) => {
  const screen = useLobbyScreen({ tab, saved });
  const connected = useConnectedCount(tab);
  const reasonId = useId();
  const { action, draft, lobby } = screen;
  const place = useServerPlace(tab.serverId);
  const { status } = useLocalServerStatus();
  const direct = draft.direct !== undefined;
  const problems = screen.runAttempted ? screen.problems.length : 0;
  return children({
    title: draft.name,
    chips: <StageChips lobby={lobby} direct={direct} changes={screen.changes} problems={problems} />,
    meta: [{ icon: 'users', text: countLabel(draft.players.length + connected) }],
    actions: <StageActions live={lobby !== undefined && lobby.phase !== 'closed'} busy={screen.busy} action={action} reasonId={reasonId} resumable={lobby?.room?.state === 'stopped'} onClose={() => void screen.close()} onResume={() => void screen.resume()} />,
    codes: lobbyCodes(lobby, place, place.local && status?.options.mode === 'lan'),
    note: action.reason && <Text id={reasonId} variant="caption" tone="dim">{action.reason}</Text>,
    config: { label: LOBBY_SCREEN.config, facts: configFacts(draft), games: stageGames(draft.direct), editLabel: LOBBY_SCREEN.configEdit, onEdit: () => openSessionEditor(saved.id) },
    children: (
      <>
        <LobbyNotices screen={screen} />
        <SeatsPane screen={screen} empty={draft.players.length + connected === 0} />
      </>
    ),
  });
};

export { SessionLobby };
