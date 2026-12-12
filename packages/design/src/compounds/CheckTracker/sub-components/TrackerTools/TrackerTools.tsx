/* @layer renderer-app @kind component */
import { Flex, SearchInput, SegmentedControl } from '@drizztdourden08/tessera/primitives';
import { TRACKER_TEXT, VIEW_OPTIONS } from '../../CheckTracker.constants';
import type { CheckView } from '../../CheckTracker.type';
import type { TrackerToolsProps } from './TrackerTools.type';

const TrackerTools = ({ query, onQueryChange, groupOptions, groupBy, onGroupByChange, view, onViewChange }: TrackerToolsProps) => (
  <Flex className="check-tools" gap="sm" align="center" wrap>
    <SearchInput className="check-tools__search" size="sm" value={query} onChange={onQueryChange} placeholder={TRACKER_TEXT.search} aria-label={TRACKER_TEXT.search} />
    <SegmentedControl
      size="sm"
      aria-label={TRACKER_TEXT.groupBy}
      value={groupBy}
      options={groupOptions.map(({ value, label }) => ({ value, label }))}
      onChange={onGroupByChange}
    />
    <SegmentedControl<CheckView>
      size="sm"
      aria-label={TRACKER_TEXT.view}
      value={view}
      options={VIEW_OPTIONS.map((option) => ({ ...option }))}
      onChange={onViewChange}
    />
  </Flex>
);

export { TrackerTools };
