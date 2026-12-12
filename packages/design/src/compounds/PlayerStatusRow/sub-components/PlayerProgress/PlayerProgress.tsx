/* @layer renderer-app @kind component */
import { ProgressBar, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { PROGRESS_TEXT } from '../../PlayerStatusRow.constants';
import type { PlayerProgressProps } from './PlayerProgress.type';

const PlayerProgress = ({ value, max, available }: PlayerProgressProps) => {
  if (available === undefined) return <ProgressBar value={value} max={max} />;
  const locked = Math.max(0, max - value - available);
  const parts = [[PROGRESS_TEXT.done, value], [PROGRESS_TEXT.available, available], [PROGRESS_TEXT.locked, locked], [PROGRESS_TEXT.of, max]];
  return (
    <Stack gap="2xs">
      <ProgressBar value={value} max={max} secondaryValue={value + available} secondaryTone="success" />
      <Text variant="caption" tone="dim" className="player-status-row__legend">
        {parts.map((part) => part.join('\u00a0')).join(' ')}
      </Text>
    </Stack>
  );
};

export { PlayerProgress };
