/* @layer renderer-app @kind component */
import { ListItemRow } from '@drizztdourden08/tessera/composites';
import { Callout, Inline, Stack, Status, Text } from '@drizztdourden08/tessera/primitives';
import { SeatAvatar } from '../LobbySeat/sub-components/SeatAvatar';
import { PlayerProgress } from './sub-components/PlayerProgress';
import type { PlayerStatusRowProps } from './PlayerStatusRow.type';
import './PlayerStatusRow.css';

const PlayerStatusRow = ({ slot, name, game, kind, status, statusTone, checks, progress, available, art, goal, warning, menu }: PlayerStatusRowProps) => {
  const meta = (
    <Stack gap="xs">
      <Text variant="caption">{kind ? `${game} · ${kind}` : game}</Text>
      {warning && <Callout tone="warning">{warning}</Callout>}
      {progress && <PlayerProgress value={progress.value} max={progress.max} available={available} />}
    </Stack>
  );
  const action = (
    <Inline gap="sm" align="center">
      <Stack gap="xs" align="end">
        <Status tone={statusTone}>{status}</Status>
        <Text variant="caption" className="player-status-row__checks">{checks}</Text>
      </Stack>
      {goal && <Text variant="caption" tone={goal.done ? 'success' : 'dim'} className="player-status-row__goal">{goal.label}</Text>}
      {menu}
    </Inline>
  );
  return (
    <ListItemRow
      actionVisibility="always"
      className="player-status-row"
      role="listitem"
      icon={<SeatAvatar key={art ?? ''} label={game} art={art} />}
      data={{ 'data-slot': String(slot) }}
      name={name}
      meta={meta}
      action={action}
    />
  );
};

export { PlayerStatusRow };
