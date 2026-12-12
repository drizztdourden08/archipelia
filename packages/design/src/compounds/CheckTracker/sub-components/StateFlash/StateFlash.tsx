/* @layer renderer-app @kind component */
import { Box } from '@drizztdourden08/tessera/primitives';
import { useStateFlash } from '../../behavior/useStateFlash';
import type { StateFlashProps } from './StateFlash.type';

const StateFlash = ({ state }: StateFlashProps) => {
  const flashes = useStateFlash(state);
  return flashes === 0 ? null : <Box as="span" key={flashes} className="check-flash" aria-hidden="true" />;
};

export { StateFlash };
