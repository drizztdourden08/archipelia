/* @layer renderer-app @kind component */
import { memo } from 'react';
import { Box, Image, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { sameItem } from '../../behavior/same-item';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { CheckItemProps } from '../../CheckTracker.type';
import { PlayerAvatar } from '../PlayerAvatar';
import { StateBadge } from '../StateBadge';
import { StateFlash } from '../StateFlash';

const CheckCardView = ({ check, selected, onPick }: CheckItemProps) => (
  <Pressable
    className="check-card"
    data-state={check.state}
    data-class={check.itemClass}
    data-selected={selected ? true : undefined}
    aria-pressed={selected}
    onClick={() => onPick(selected ? '' : check.id)}
  >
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
    <StateFlash state={check.state} />
  </Pressable>
);

const CheckCard = memo(CheckCardView, sameItem);

export { CheckCard };
