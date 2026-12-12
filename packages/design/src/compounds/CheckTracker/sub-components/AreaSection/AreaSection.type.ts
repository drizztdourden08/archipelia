/* @layer renderer-app @kind types */
import type { CheckSection, CheckView } from '../../CheckTracker.type';

type AreaSectionProps = {
  section: CheckSection;
  view: CheckView;
  folded: boolean;
  onToggle: (key: string) => void;
  selected: string;
  onPick: (id: string) => void;
};

export type { AreaSectionProps };
