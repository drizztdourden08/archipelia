/* @layer renderer-app @kind logic */
import type { Check, CheckSection } from '../CheckTracker.type';

const checkIn = (sections: readonly CheckSection[], id: string): Check | undefined => {
  if (!id) return undefined;
  return sections.flatMap(({ checks }) => checks).find((check) => check.id === id);
};

export { checkIn };
