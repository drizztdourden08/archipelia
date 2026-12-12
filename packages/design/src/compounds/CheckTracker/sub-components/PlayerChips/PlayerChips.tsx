/* @layer renderer-app @kind component */
import { Box, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { usePlayerTint } from '../../behavior/usePlayerTint';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import { PlayerAvatar } from '../PlayerAvatar';
import type { PlayerChipsProps } from './PlayerChips.type';

const PlayerChips = ({ players, active, onChange }: PlayerChipsProps) => {
  const tintOf = usePlayerTint();
  return (
    <Box className="check-players" role="group" aria-label={TRACKER_TEXT.players}>
      <Pressable className="check-player" data-tint="primary" aria-pressed={active === ''} onClick={() => onChange('')}>
        <PlayerAvatar text={String(players.length)} />
        <Text as="span" className="check-player__name">{TRACKER_TEXT.everyone}</Text>
      </Pressable>
      {players.map(({ key, name, available }) => (
        <Pressable key={key} className="check-player" data-tint={tintOf(name)} aria-pressed={key === active} onClick={() => onChange(key)}>
          <PlayerAvatar name={name} />
          <Text as="span" className="check-player__name">{name}</Text>
          {available !== undefined && <Text as="span" className="check-player__count">{available}</Text>}
        </Pressable>
      ))}
    </Box>
  );
};

export { PlayerChips };
