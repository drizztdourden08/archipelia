/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { AreaBanner } from '../AreaBanner';
import { CheckCard } from '../CheckCard';
import { CheckRow } from '../CheckRow';
import type { AreaSectionProps } from './AreaSection.type';

const AreaSection = ({ section, view, folded, onToggle, selected, onPick }: AreaSectionProps) => {
  const Part = view === 'cards' ? CheckCard : CheckRow;
  return (
    <Box as="section" className="check-section" aria-label={section.label}>
      <AreaBanner section={section} folded={folded} onToggle={() => onToggle(section.key)} />
      {!folded && (
        <Box className={view === 'cards' ? 'check-section__cards' : 'check-section__rows'}>
          {section.checks.map((check) => (
            <Part key={check.id} check={check} selected={check.id === selected} onPick={onPick} />
          ))}
        </Box>
      )}
    </Box>
  );
};

export { AreaSection };
