/* @layer server @kind logic */
import type { CliContext } from '../cli.type';

const printPairs = ({ out }: Pick<CliContext, 'out'>, pairs: readonly (readonly [string, string])[]): void => {
  const width = Math.max(0, ...pairs.map(([key]) => key.length));
  pairs.forEach(([key, value]) => out(`${`${key}:`.padEnd(width + 2)}${value}`));
};

export { printPairs };
