/* @layer server @kind logic */
import { EXIT } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { commandUsage } from '../registry/command-usage';
import { usageLines } from '../registry/usage-lines';

const helpCommand: CommandSpec = {
  group: '',
  name: 'help',
  usage: 'help [group]',
  summary: 'show this text, or the commands of one group',
  flags: [],
  run: ({ words, catalog, out, err }) => {
    const group = words[0];
    const top = catalog.find((info) => info.group === '' && info.name === group);
    if (top && !catalog.some((info) => info.group === group)) {
      commandUsage(top).forEach(out);
      return Promise.resolve(EXIT.ok);
    }
    if (group !== undefined && !catalog.some((info) => info.group === group)) {
      err(`There is no command group "${group}".`);
      usageLines(catalog).forEach(err);
      return Promise.resolve(EXIT.usage);
    }
    usageLines(catalog, group).forEach(out);
    return Promise.resolve(EXIT.ok);
  },
};

export { helpCommand };
