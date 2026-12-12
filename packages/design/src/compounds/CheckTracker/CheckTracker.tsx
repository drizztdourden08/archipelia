/* @layer renderer-app @kind component */
import { useMemo } from 'react';
import { Box, Text, useEscapeStack } from '@drizztdourden08/tessera/primitives';
import { checkIn } from './behavior/check-in';
import { PlayerTints } from './behavior/player-tints';
import { toggledOf } from './behavior/toggled-of';
import type { CheckTrackerProps } from './CheckTracker.type';
import { AreaSection } from './sub-components/AreaSection';
import { CheckDetail } from './sub-components/CheckDetail';
import { PlayerChips } from './sub-components/PlayerChips';
import { StatusFilters } from './sub-components/StatusFilters';
import { TrackerTools } from './sub-components/TrackerTools';
import './CheckTracker.css';

const CheckTracker = (props: CheckTrackerProps) => {
  const { players, sections, folded, onFoldedChange, selected, onSelectedChange, view, note, emptyLabel } = props;
  const open = checkIn(sections, selected);
  const names = useMemo(() => players.map(({ name }) => name), [players]);
  const close = () => onSelectedChange('');
  useEscapeStack({ level: 'dialog', active: open !== undefined, onEscape: close });
  return (
    <PlayerTints.Provider value={names}>
      <Box className="check-tracker">
        <Box className="check-tracker__body">
          <Box className="check-tracker__main">
            <Box className="check-tracker__head">
              <StatusFilters filters={props.filters} active={props.filter} onChange={props.onFilterChange} />
              <PlayerChips players={players} active={props.player} onChange={props.onPlayerChange} />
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
          </Box>
          {open && <CheckDetail key={open.id} check={open} onClose={close} />}
        </Box>
      </Box>
    </PlayerTints.Provider>
  );
};

export { CheckTracker };
