/* @layer renderer-app @kind component */
import { Box, Icon, Text } from '@drizztdourden08/tessera/primitives';
import { STATE_ICON, STATE_LABEL } from '../../CheckTracker.constants';
import type { StateBadgeProps } from './StateBadge.type';

const StateBadge = ({ state, withText = false }: StateBadgeProps) => (
  <Box as="span" className="check-badge" data-state={state} data-text={withText ? true : undefined}>
    <Icon name={STATE_ICON[state]} size={12} label={withText ? undefined : STATE_LABEL[state]} />
    {withText && <Text as="span" className="check-badge__text">{STATE_LABEL[state]}</Text>}
  </Box>
);

export { StateBadge };
