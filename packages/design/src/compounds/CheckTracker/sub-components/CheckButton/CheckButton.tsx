/* @layer renderer-app @kind component */
import { Pressable } from '@drizztdourden08/tessera/primitives';
import { StateFlash } from '../StateFlash';
import type { CheckButtonProps } from './CheckButton.type';

const CheckButton = ({ className, check, selected, onPick, children }: CheckButtonProps) => (
  <Pressable
    className={className}
    data-state={check.state}
    data-class={check.itemClass}
    data-selected={selected ? true : undefined}
    aria-pressed={selected}
    onClick={() => onPick(selected ? '' : check.id)}
  >
    {children}
    <StateFlash state={check.state} />
  </Pressable>
);

export { CheckButton };
