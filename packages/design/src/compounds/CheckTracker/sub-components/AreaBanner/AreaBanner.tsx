/* @layer renderer-app @kind component */
import { Box, Icon, Image, Pressable, ProgressRing, Text } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { AreaBannerProps } from './AreaBanner.type';

const AreaBanner = ({ section, folded, onToggle }: AreaBannerProps) => {
  const { label, art, checked, total, available, locked } = section;
  return (
    <Box as="header" className="area-banner" data-art={art ? true : undefined}>
      {art && <Image className="area-banner__pic" src={art} alt="" fit="cover" placeholder="none" decoding="async" />}
      <Pressable className="area-banner__button" aria-expanded={!folded} onClick={onToggle}>
        <Box as="span" className="area-banner__ring">
          <ProgressRing className="area-banner__gauge" progress={total === 0 ? 0 : checked / total} radius={15} strokeWidth={3} />
          <Text as="span" className="area-banner__ratio">{`${checked}/${total}`}</Text>
        </Box>
        <Box as="span" className="area-banner__text">
          <Text as="span" className="area-banner__name">{label}</Text>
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
        </Box>
        <Icon name={folded ? 'chevron-right' : 'chevron-down'} size={16} className="area-banner__chevron" />
      </Pressable>
    </Box>
  );
};

export { AreaBanner };
