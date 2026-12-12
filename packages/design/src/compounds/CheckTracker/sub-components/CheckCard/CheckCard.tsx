/* @layer renderer-app @kind component */
import { memo } from 'react';
import { Box, Image, Text } from '@drizztdourden08/tessera/primitives';
import { sameItem } from '../../behavior/same-item';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { CheckItemProps } from '../../CheckTracker.type';
import { CheckButton } from '../CheckButton';
import { PlayerAvatar } from '../PlayerAvatar';
import { StateBadge } from '../StateBadge';

const CheckCardView = (props: CheckItemProps) => {
  const { check } = props;
  return (
    <CheckButton className="check-card" {...props}>
      <Box as="span" className="check-card__art">
        <Image className="check-card__pic" src={check.art} alt="" fit="contain" placeholder="none" decoding="async" />
        <StateBadge state={check.state} />
        <PlayerAvatar name={check.finder} />
      </Box>
      <Box as="span" className="check-card__text">
        <Text as="b" className="check-card__item">{check.item}</Text>
        <Text as="span" className="check-card__place">{check.place}</Text>
        {check.receiver && <Text as="span" className="check-card__for">{`${TRACKER_TEXT.for} ${check.receiver}`}</Text>}
      </Box>
    </CheckButton>
  );
};

const CheckCard = memo(CheckCardView, sameItem);

export { CheckCard };
