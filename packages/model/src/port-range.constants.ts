/* @layer core @kind config */
const PORT_BOUNDS = { min: 1024, max: 65535 };

const PORT_PROBLEM = `The port must be between ${PORT_BOUNDS.min} and ${PORT_BOUNDS.max}.`;

const DEFAULT_PORT_COUNT = 10;

const PORT_COUNT_BOUNDS = { min: 1, max: 100 };

export { DEFAULT_PORT_COUNT, PORT_BOUNDS, PORT_COUNT_BOUNDS, PORT_PROBLEM };
