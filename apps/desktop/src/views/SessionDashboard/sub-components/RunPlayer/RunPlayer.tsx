/* @layer renderer-app @kind component */
import { PlayerStatusRow } from '@archipelia/design';
import { useGameArt } from '../../../../hooks/useGameArt';
import { playerMenuGroups } from '../../behavior/player-menu-groups';
import { runRowOf } from '../../behavior/run-row-of';
import { PlayerMenu } from '../PlayerMenu';
import type { RunPlayerProps } from './RunPlayer.type';

const RunPlayer = ({ session, row, confirm, off, progress }: RunPlayerProps) => {
  const art = useGameArt(row.game);
  return (
    <PlayerStatusRow
      {...runRowOf(row, session, progress)}
      art={art}
      menu={<PlayerMenu name={row.name} groups={playerMenuGroups(row.name, confirm, off)} />}
    />
  );
};

export { RunPlayer };
