/* @layer renderer-app @kind logic */
import { DETAIL_LABEL } from '../CheckTracker.constants';
import type { Check } from '../CheckTracker.type';

const detailRowsOf = (check: Check): (readonly [string, string])[] => [
  [DETAIL_LABEL.where, check.fullPlace],
  [DETAIL_LABEL.area, check.area],
  [DETAIL_LABEL.sphere, check.sphere],
  [DETAIL_LABEL.found, check.finder],
  [DETAIL_LABEL.goes, check.receiver ?? check.finder],
];

export { detailRowsOf };
