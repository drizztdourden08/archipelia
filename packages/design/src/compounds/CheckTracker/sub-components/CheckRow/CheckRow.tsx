/* @layer renderer-app @kind component */
import { memo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { sameItem } from '../../behavior/same-item';
import type { CheckItemProps } from '../../CheckTracker.type';
import { CheckButton } from '../CheckButton';
import { PlayerRoute } from '../PlayerRoute';
import { StateBadge } from '../StateBadge';

const CheckRowView = (props: CheckItemProps) => {
  const { check } = props;
  return (
    <CheckButton className="check-row" {...props}>
      <Box as="span" className="check-row__text">
        <Text as="b" className="check-row__item">{check.item}</Text>
        <Text as="span" className="check-row__place">{check.place}</Text>
      </Box>
      <PlayerRoute finder={check.finder} receiver={check.receiver} />
      <StateBadge state={check.state} withText />
    </CheckButton>
  );
};

const CheckRow = memo(CheckRowView, sameItem);

export { CheckRow };
