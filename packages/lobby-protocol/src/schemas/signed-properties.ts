/* @layer protocol @kind data */

const SIGNED_PROPERTIES = {
  seq: { $ref: '#/$defs/seq' },
  counter: { $ref: '#/$defs/counter' },
  sig: { $ref: '#/$defs/signature' },
};

export { SIGNED_PROPERTIES };
