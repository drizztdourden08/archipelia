/* @layer renderer-app @kind hook */
import { useState } from 'react';
import type { CheckState } from '../CheckTracker.type';

const useStateFlash = (state: CheckState): number => {
  const [seen, setSeen] = useState(state);
  const [flashes, setFlashes] = useState(0);
  if (seen !== state) {
    setSeen(state);
    setFlashes(flashes + 1);
  }
  return flashes;
};

export { useStateFlash };
