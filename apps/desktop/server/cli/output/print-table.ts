/* @layer server @kind logic */
import type { CliContext } from '../cli.type';

const printTable = ({ out }: Pick<CliContext, 'out'>, headers: readonly string[], rows: readonly (readonly string[])[]): void => {
  const widths = headers.map((header, column) => Math.max(header.length, ...rows.map((row) => (row[column] ?? '').length)));
  const line = (cells: readonly string[]) => cells.map((cell, column) => cell.padEnd(widths[column] ?? 0)).join('  ').trimEnd();
  out(line(headers));
  rows.forEach((row) => out(line(row)));
};

export { printTable };
