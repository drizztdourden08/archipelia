/* @layer renderer-app @kind component */
import type { KeyboardEvent } from 'react';
import { Box, Text } from '@drizztdourden08/tessera/primitives';
import { checkIn } from './behavior/check-in';
import { toggledOf } from './behavior/toggled-of';
import type { CheckTrackerProps } from './CheckTracker.type';
import { AreaSection } from './sub-components/AreaSection';
import { CheckDetail } from './sub-components/CheckDetail';
import { PlayerChips } from './sub-components/PlayerChips';
import { StatusFilters } from './sub-components/StatusFilters';
import { TrackerTools } from './sub-components/TrackerTools';
import './CheckTracker.css';

const CheckTracker = (props: CheckTrackerProps) => {
  const { sections, folded, onFoldedChange, selected, onSelectedChange, view, note, emptyLabel } = props;
  const open = checkIn(sections, selected);
  const closeOnEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && open) onSelectedChange('');
  };
  return (
    <Box className="check-tracker" onKeyDown={closeOnEscape}>
      <Box className="check-tracker__head">
        <StatusFilters filters={props.filters} active={props.filter} onChange={props.onFilterChange} />
        <PlayerChips players={props.players} active={props.player} onChange={props.onPlayerChange} />
        <TrackerTools
          query={props.query}
          onQueryChange={props.onQueryChange}
          groupOptions={props.groupOptions}
          groupBy={props.groupBy}
          onGroupByChange={props.onGroupByChange}
          view={view}
          onViewChange={props.onViewChange}
        />
        {note && <Text as="p" variant="caption" tone="dim" className="check-tracker__note">{note}</Text>}
      </Box>
      <Box className="check-tracker__body">
        <Box className="check-tracker__list">
          {sections.length === 0 && <Text as="p" tone="dim" className="check-tracker__empty">{emptyLabel}</Text>}
          {sections.map((section) => (
            <AreaSection
              key={section.key}
              section={section}
              view={view}
              folded={folded.includes(section.key)}
              onToggle={(key) => onFoldedChange(toggledOf(folded, key))}
              selected={selected}
              onPick={onSelectedChange}
            />
          ))}
        </Box>
        {open && <CheckDetail key={open.id} check={open} onClose={() => onSelectedChange('')} />}
      </Box>
    </Box>
  );
};

export { CheckTracker };
