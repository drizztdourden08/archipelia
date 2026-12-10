/* @layer core @kind logic */
const readCount = (request: Record<string, unknown>, key: string, fallback: number): number => {
  const value = request[key];
  if (value === undefined) return fallback;
  if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) throw new Error(`${key} must be a whole number of zero or more`);
  return value;
};

export { readCount };
