/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { printTable } from '../../output/print-table';
import { needServer } from './need-server';
import type { YamlReportRow } from './games.type';

const readYaml = (file: string): Promise<string> =>
  readFile(file, 'utf8').catch(() => {
    throw new Error(`Cannot read ${file}.`);
  });

const gamesCheckCommand: CommandSpec = {
  group: 'games',
  name: 'check',
  usage: 'check <file...>',
  summary: 'check player YAML files against the installed games (needs a running server)',
  flags: [],
  run: async (context) => {
    if (context.words.length === 0) {
      context.err('Name at least one file: games check <file...>.');
      return EXIT.usage;
    }
    const texts = await Promise.all(context.words.map(readYaml));
    const reports = await needServer(context, 'games check', async (client) => {
      const done: YamlReportRow[] = [];
      for (const yaml of texts) done.push((await client.call('yaml.check', { yaml })) as YamlReportRow);
      return done;
    });
    const results = reports.map((report, index) => ({ file: context.words[index] ?? '', ...report }));
    const rows = results.flatMap(({ file, issues }) => issues.map((issue) => [file, String(issue.document), issue.name ?? '', issue.message]));
    emitResult(context, results, () => {
      if (rows.length === 0) context.out(`${results.length} file(s) checked, no issue.`);
      else printTable(context, ['FILE', 'DOCUMENT', 'NAME', 'MESSAGE'], rows);
    });
    return rows.length === 0 ? EXIT.ok : EXIT.failed;
  },
};

export { gamesCheckCommand };
