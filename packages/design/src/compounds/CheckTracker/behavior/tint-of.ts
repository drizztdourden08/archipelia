/* @layer renderer-app @kind logic */
import { AVATAR_TINTS } from '../CheckTracker.constants';

const tintOf = (name: string): (typeof AVATAR_TINTS)[number] => {
  const total = [...name.toLowerCase()].reduce((sum, char) => sum + (char.codePointAt(0) ?? 0), 0);
  return AVATAR_TINTS[total % AVATAR_TINTS.length] ?? AVATAR_TINTS[0];
};

export { tintOf };
