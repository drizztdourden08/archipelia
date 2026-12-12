/* @layer core @kind logic */
import { TRACKER_SUFFIX } from './tracker.constants';

const trackerFileOf = (zip: string): string => zip.replace(/\.zip$/i, TRACKER_SUFFIX);

export { trackerFileOf };
