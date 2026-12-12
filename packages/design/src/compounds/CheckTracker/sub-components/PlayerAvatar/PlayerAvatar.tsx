/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { initialOf } from '../../behavior/initial-of';
import { usePlayerTint } from '../../behavior/usePlayerTint';
import type { PlayerAvatarProps } from './PlayerAvatar.type';

const PlayerAvatar = ({ name, text }: PlayerAvatarProps) => {
  const tintOf = usePlayerTint();
  return (
    <Box as="span" className="check-avatar" data-tint={name ? tintOf(name) : 'primary'} aria-hidden="true">
      {text ?? initialOf(name ?? '')}
    </Box>
  );
};

export { PlayerAvatar };
