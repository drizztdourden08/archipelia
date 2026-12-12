/* @layer renderer-app @kind component */
import { Text } from '@drizztdourden08/tessera/primitives';
import { CLASS_LABEL } from '../../CheckTracker.constants';
import type { ClassTagProps } from './ClassTag.type';

const ClassTag = ({ itemClass }: ClassTagProps) => (
  <Text as="span" className="check-class">{CLASS_LABEL[itemClass]}</Text>
);

export { ClassTag };
