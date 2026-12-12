/* @layer renderer-app @kind component */
import { Box, Icon, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { detailRowsOf } from '../../behavior/detail-rows-of';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import { ClassTag } from '../ClassTag';
import { PlayerRoute } from '../PlayerRoute';
import type { CheckDetailProps } from './CheckDetail.type';

const CheckDetail = ({ check, onClose }: CheckDetailProps) => (
  <Box as="aside" className="check-detail" data-state={check.state} data-class={check.itemClass} aria-label={TRACKER_TEXT.details}>
    <Pressable className="check-detail__close" aria-label={TRACKER_TEXT.close} onClick={onClose}>
      <Icon name="x" size={14} />
    </Pressable>
    <ClassTag itemClass={check.itemClass} />
    <Text as="h2" className="check-detail__title">{check.item}</Text>
    <Text as="span" className="check-detail__now">{check.stateText}</Text>
    <PlayerRoute finder={check.finder} receiver={check.receiver} />
    <Box as="dl" className="check-detail__facts">
      {detailRowsOf(check).map(([label, value]) => (
        <Box key={label} className="check-detail__fact">
          <Box as="dt">{label}</Box>
          <Box as="dd">{value}</Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export { CheckDetail };
