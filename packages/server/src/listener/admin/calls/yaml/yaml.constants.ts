/* @layer core @kind config */
import type { OptionType } from '@drizztdourden08/archipelia-client-kit';
import type { OptionKind } from '@archipelia/model';

const ROW_TYPES: Record<OptionKind, OptionType> = {
  toggle: 'toggle',
  choice: 'choice',
  range: 'range',
  'named-range': 'range',
  text: 'text',
  set: 'set',
  list: 'list',
  counter: 'dict',
  dict: 'dict',
};

const WEIGHTED_KINDS: readonly OptionKind[] = ['toggle', 'choice', 'range', 'named-range', 'text'];

const DEFAULT_SLOT_NAME = 'Player';

export { DEFAULT_SLOT_NAME, ROW_TYPES, WEIGHTED_KINDS };
