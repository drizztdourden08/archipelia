/* @layer renderer-app @kind logic */
import { CHECK_FIELDS } from '../CheckTracker.constants';
import type { CheckItemProps } from '../CheckTracker.type';

const sameItem = (before: CheckItemProps, after: CheckItemProps): boolean =>
  before.selected === after.selected && before.onPick === after.onPick && CHECK_FIELDS.every((field) => before.check[field] === after.check[field]);

export { sameItem };
