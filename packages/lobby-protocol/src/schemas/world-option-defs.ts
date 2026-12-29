/* @layer protocol @kind data */
import { SETUP_OPTION_TEXT_MAX } from '../protocol/play.constants';
import { WORLD_CHOICES_MAX, WORLD_DESCRIPTION_MAX, WORLD_LABEL_MAX, WORLD_NUMBER_LIMIT, WORLD_TEXT_MAX } from '../protocol/world.constants';
import { OPTION_NAME_PATTERN, PRINTABLE_PATTERN } from './patterns.constants';

const label = { type: 'string', minLength: 1, maxLength: WORLD_LABEL_MAX, pattern: PRINTABLE_PATTERN };

const description = { type: 'string', maxLength: WORLD_DESCRIPTION_MAX };

const whole = { type: 'integer', minimum: -WORLD_NUMBER_LIMIT, maximum: WORLD_NUMBER_LIMIT };

const optionBase = { name: { $ref: '#/$defs/optionName' }, label, description, group: label };

const baseRequired = ['name', 'label', 'kind', 'default'];

const WORLD_OPTION_DEFS = {
  worldLabel: label,
  worldDescription: description,
  optionName: { type: 'string', pattern: OPTION_NAME_PATTERN },
  optionChoice: {
    type: 'object',
    required: ['value', 'label'],
    properties: { value: { type: 'string', minLength: 1, maxLength: WORLD_TEXT_MAX, pattern: PRINTABLE_PATTERN }, label },
  },
  optionChoices: { type: 'array', minItems: 1, maxItems: WORLD_CHOICES_MAX, items: { $ref: '#/$defs/optionChoice' } },
  toggleOption: {
    type: 'object',
    required: baseRequired,
    properties: { ...optionBase, kind: { const: 'toggle' }, default: { type: 'boolean' } },
  },
  choiceOption: {
    type: 'object',
    required: [...baseRequired, 'choices'],
    properties: { ...optionBase, kind: { const: 'choice' }, choices: { $ref: '#/$defs/optionChoices' }, default: { type: 'string' } },
  },
  rangeOption: {
    type: 'object',
    required: [...baseRequired, 'min', 'max'],
    properties: { ...optionBase, kind: { const: 'range' }, min: whole, max: whole, step: { type: 'integer', minimum: 1, maximum: WORLD_NUMBER_LIMIT }, default: whole },
  },
  textOption: {
    type: 'object',
    required: [...baseRequired, 'maxLength'],
    properties: {
      ...optionBase,
      kind: { const: 'text' },
      maxLength: { type: 'integer', minimum: 1, maximum: SETUP_OPTION_TEXT_MAX },
      default: { type: 'string', maxLength: SETUP_OPTION_TEXT_MAX },
    },
  },
  setOption: {
    type: 'object',
    required: [...baseRequired, 'choices'],
    properties: {
      ...optionBase,
      kind: { const: 'set' },
      choices: { $ref: '#/$defs/optionChoices' },
      default: { type: 'array', maxItems: WORLD_CHOICES_MAX, items: { type: 'string' } },
    },
  },
  dictOption: {
    type: 'object',
    required: baseRequired,
    properties: { ...optionBase, kind: { const: 'dict' }, default: { type: 'object' } },
  },
  optionDefinition: {
    oneOf: [
      { $ref: '#/$defs/toggleOption' },
      { $ref: '#/$defs/choiceOption' },
      { $ref: '#/$defs/rangeOption' },
      { $ref: '#/$defs/textOption' },
      { $ref: '#/$defs/setOption' },
      { $ref: '#/$defs/dictOption' },
    ],
  },
};

export { WORLD_OPTION_DEFS };
