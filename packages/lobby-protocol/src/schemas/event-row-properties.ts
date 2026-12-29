/* @layer protocol @kind data */

const EVENT_ROW_PROPERTIES = {
  number: { type: 'integer', minimum: 1 },
  from: { $ref: '#/$defs/text64' },
  at: { $ref: '#/$defs/epochMs' },
  kind: { $ref: '#/$defs/eventKind' },
  body: { $ref: '#/$defs/eventBody' },
};

export { EVENT_ROW_PROPERTIES };
