/* @layer renderer-app @kind component */
import { Box, Icon, Pressable, Text } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TEXT } from '../../CheckTracker.constants';
import type { StatusFiltersProps } from './StatusFilters.type';

const StatusFilters = ({ filters, active, onChange }: StatusFiltersProps) => (
  <Box className="check-filters" role="group" aria-label={TRACKER_TEXT.filters}>
    {filters.map(({ key, label, count, icon, tone }) => (
      <Pressable key={key} className="check-filter" data-tone={tone} aria-pressed={key === active} onClick={() => onChange(key)}>
        <Icon name={icon} size={12} className="check-filter__icon" />
        <Text as="span" className="check-filter__count">{count}</Text>
        <Text as="span" className="check-filter__label">{label}</Text>
      </Pressable>
    ))}
  </Box>
);

export { StatusFilters };
