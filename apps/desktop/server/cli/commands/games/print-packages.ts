/* @layer server @kind logic */
import type { CliContext } from '../../cli.type';
import type { PackageRow } from './games.type';

const printPackages = ({ err }: Pick<CliContext, 'err'>, game: string, packages: readonly PackageRow[]): void => {
  err(`${game} needs these extra Python packages:`);
  packages.forEach((entry) => err(`  ${entry.name} ${entry.version}`));
  err('Run the command again with --yes to accept them.');
};

export { printPackages };
