/* @layer renderer-app @kind component */
import { Box, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import { PlayerAvatar } from '../PlayerAvatar';
import type { PlayerRouteProps } from './PlayerRoute.type';

const PlayerRoute = ({ finder, receiver }: PlayerRouteProps) => (
  <Box as="span" className="check-route">
    <PlayerAvatar name={finder} />
    {receiver && <Icon name="arrow-right" size={12} label={TRACKER_TEXT.for} className="check-route__arrow" />}
    {receiver && <PlayerAvatar name={receiver} />}
    <Text as="span" className="check-route__name">{receiver ?? finder}</Text>
  </Box>
);

export { PlayerRoute };
