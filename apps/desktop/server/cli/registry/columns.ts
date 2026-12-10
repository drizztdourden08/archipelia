/* @layer server @kind logic */
import type { Row } from './registry.type';

const columns = (rows: readonly Row[]): string[] => {
  const width = Math.max(0, ...rows.map(([left]) => left.length));
  return rows.map(([left, right]) => `  ${left.padEnd(width)}  ${right}`);
};

export { columns };
