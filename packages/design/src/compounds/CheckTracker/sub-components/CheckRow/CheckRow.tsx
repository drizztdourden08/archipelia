/* @layer renderer-app @kind component */
import { memo } from 'react';
import { Box, Image, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { sameItem } from '../../behavior/same-item';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { CheckItemProps } from '../../CheckTracker.type';
import { PlayerAvatar } from '../PlayerAvatar';
import { StateBadge } from '../StateBadge';
import { StateFlash } from '../StateFlash';

const CheckRowView = ({ check, selected, onPick }: CheckItemProps) => (
  <Pressable
    className="check-row"
    data-state={check.state}
    data-class={check.itemClass}
    data-selected={selected ? true : undefined}
    aria-pressed={selected}
    onClick={() => onPick(selected ? '' : check.id)}
  >
    <Image className="check-row__pic" src={check.art} alt="" fit="contain" placeholder="none" decoding="async" />
    <Box as="span" className="check-row__text">
      <Text as="b" className="check-row__item">{check.item}</Text>
      <Text as="span" className="check-row__place">{check.place}</Text>
    </Box>
    <PlayerAvatar name={check.finder} />
    <Text as="span" className="check-row__for">{check.receiver ? `${TRACKER_TEXT.for} ${check.receiver}` : ''}</Text>
    <StateBadge state={check.state} withText />
    <StateFlash state={check.state} />
  </Pressable>
);

const CheckRow = memo(CheckRowView, sameItem);

export { CheckRow };
