/* @layer renderer-app @kind component */
import { Tag } from '@drizztdourden08/tessera/primitives';
import type { StatusDef } from '@drizztdourden08/tessera/primitives';
import { phaseLook } from '../../../../stage';
import { LOBBY_PHASES } from '../../../../lobbies/lobby-statuses.constants';
import { LOBBY_SCREEN } from '../../SessionLobby.constants';
import { problemsLabel } from '../../behavior/problems-label';
import { shownPhase } from '../../behavior/shown-phase';
import { ChangesChip } from '../ChangesChip';
import type { StageChipsProps } from './StageChips.type';

const StageChips = ({ lobby, serverId, direct, changes, count, problems }: StageChipsProps) => {
  const phase: StatusDef | undefined = lobby ? LOBBY_PHASES[shownPhase(lobby.phase, direct)] : undefined;
  return (
    <>
      <Tag {...phaseLook(phase?.tone ?? 'neutral')} pill dot>{phase ? `${LOBBY_SCREEN.lobby} ${phase.label.toLowerCase()}` : LOBBY_SCREEN.loading}</Tag>
      {problems > 0 && <Tag {...phaseLook('danger')} pill>{problemsLabel(problems)}</Tag>}
      <ChangesChip changes={changes} />
    </>
  );
};

export { StageChips };
