/* @layer renderer-app @kind component */
import { Badge, Box, Icon, Tag, Text } from '@drizztdourden08/tessera/primitives';
import { ItemMark } from '../ItemMark';
import type { SpoilerRowItemProps } from './SpoilerRowItem.type';

const SpoilerRowItem = ({ row, view }: SpoilerRowItemProps) => {
  const { primary, secondary, mark, state, receiver, sphere, detail } = row;
  return (
    <Box className={`spoiler-row spoiler-row--${mark?.tone ?? 'unknown'} spoiler-row--${view}`}>
      {mark && <ItemMark {...mark} />}
      {state && <Tag variant="urgency" color={state.color}>{state.label}</Tag>}
      <Text className="spoiler-row__location" title={primary}>{primary}</Text>
      {secondary !== undefined && (
        <>
          <Icon name="arrow-right" size={10} className="spoiler-row__arrow" />
          <Text className="spoiler-row__item" title={secondary}>{secondary}</Text>
        </>
      )}
      {receiver !== undefined && <Tag variant="urgency" color="info" title={`Goes to ${receiver}`}>{receiver}</Tag>}
      {sphere != null && <Badge variant="inline" color="tame" value={`S${sphere}`} label={`Sphere ${sphere}`} />}
      {view === 'detailed' && detail && <Text className="spoiler-row__detail" title={detail}>{detail}</Text>}
    </Box>
  );
};

export { SpoilerRowItem };
