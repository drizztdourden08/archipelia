/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { FilesReport, YamlCheckReport, YamlFile } from './players.type';

const checkYamlFiles = async (client: AdminClient, files: readonly YamlFile[]): Promise<FilesReport> => {
  const reports = await Promise.all(files.map(async (file) => ({ file, report: (await client.call('yaml.check', { yaml: file.text })) as YamlCheckReport })));
  const issues = reports.flatMap(({ file, report }) => report.issues.map((issue) => {
    const who = issue.name ? ` (${issue.name})` : '';
    return `${file.name}, player file ${issue.document}${who}: ${issue.message}`;
  }));
  return { ok: issues.length === 0, issues, slots: reports.flatMap(({ report }) => report.slots) };
};

export { checkYamlFiles };
