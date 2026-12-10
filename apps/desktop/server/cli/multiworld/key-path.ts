/* @layer server @kind logic */
const keyPath = (parent: string, key: string | number): string => (parent === '' ? String(key) : `${parent}.${key}`);

export { keyPath };
