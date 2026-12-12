/* @layer renderer-app @kind component */
import { Stack } from '@drizztdourden08/tessera/primitives';
import { RUN_STAGE_TEXT } from '../../behavior/run-stage.constants';
import { useRoomCommand } from '../../behavior/useRoomCommand';
import { RunPlayer } from '../RunPlayer';
import type { RunPlayersProps } from './RunPlayers.type';

const RunPlayers = ({ session, rows, progress = [] }: RunPlayersProps) => {
  const confirm = useRoomCommand(session.id);
  const off = session.status !== 'hosting';
  if (rows.length === 0) return null;
  return (
    <Stack gap="sm" role="list" aria-label={RUN_STAGE_TEXT.players}>
      {rows.map((row) => <RunPlayer key={row.slot} session={session} row={row} confirm={confirm} off={off} progress={progress.find(({ slot }) => slot === row.slot)} />)}
    </Stack>
  );
};

export { RunPlayers };
