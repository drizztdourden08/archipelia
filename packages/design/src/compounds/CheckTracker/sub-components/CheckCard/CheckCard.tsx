/* @layer renderer-app @kind component */
import { memo } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { sameItem } from '../../behavior/same-item';
import type { CheckItemProps } from '../../CheckTracker.type';
import { CheckButton } from '../CheckButton';
import { ClassTag } from '../ClassTag';
import { PlayerRoute } from '../PlayerRoute';
import { StateBadge } from '../StateBadge';

const CheckCardView = (props: CheckItemProps) => {
  const { check } = props;
  return (
    <CheckButton className="check-card" {...props}>
      <Box as="span" className="check-card__top">
        <ClassTag itemClass={check.itemClass} />
        <StateBadge state={check.state} />
      </Box>
      <Text as="b" className="check-card__item">{check.item}</Text>
      <Text as="span" className="check-card__place">{check.place}</Text>
      <PlayerRoute finder={check.finder} receiver={check.receiver} />
    </CheckButton>
  );
};

const CheckCard = memo(CheckCardView, sameItem);

export { CheckCard };
