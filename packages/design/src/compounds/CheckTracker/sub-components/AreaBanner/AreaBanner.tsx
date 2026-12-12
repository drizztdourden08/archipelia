/* @layer renderer-app @kind component */
import { Box, Icon, Pressable, ProgressBar, Text } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { AreaBannerProps } from './AreaBanner.type';

const AreaBanner = ({ section, folded, onToggle }: AreaBannerProps) => {
  const { label, checked, total, available, locked } = section;
  return (
    <Box as="header" className="area-banner">
      <Pressable className="area-banner__button" aria-expanded={!folded} onClick={onToggle}>
        <Box as="span" className="area-banner__line">
          <Icon name={folded ? 'chevron-right' : 'chevron-down'} size={16} className="area-banner__chevron" />
          <Text as="span" className="area-banner__name">{label}</Text>
          <Text as="span" className="area-banner__ratio">{`${checked} / ${total}`}</Text>
        </Box>
        <ProgressBar className="area-banner__bar" value={checked} max={Math.max(total, 1)} secondaryValue={checked + (available ?? 0)} secondaryTone="success" />
        <Text as="span" className="area-banner__counts">
          {available === undefined ? (
            `${total - checked} ${TRACKER_TEXT.notChecked}`
          ) : (
            <>
              <Text as="b" className="area-banner__available">{`${available} ${TRACKER_TEXT.available}`}</Text>
              {`, ${locked ?? 0} ${TRACKER_TEXT.locked}`}
            </>
          )}
        </Text>
      </Pressable>
    </Box>
  );
};

export { AreaBanner };
