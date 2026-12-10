/* @layer server @kind logic */
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { FilesReport, NewSlot, YamlFile } from './players.type';

type Report = { ok: boolean; issues: { document: number; name?: string; message: string }[]; slots: NewSlot[] };

const checkYamlFiles = async (client: AdminClient, files: readonly YamlFile[]): Promise<FilesReport> => {
  const reports = await Promise.all(files.map(async (file) => ({ file, report: (await client.call('yaml.check', { yaml: file.text })) as Report })));
  const issues = reports.flatMap(({ file, report }) => report.issues.map((issue) => {
    const who = issue.name ? ` (${issue.name})` : '';
    return `${file.name}, player file ${issue.document}${who}: ${issue.message}`;
  }));
  return { ok: issues.length === 0, issues, slots: reports.flatMap(({ report }) => report.slots) };
};

export { checkYamlFiles };
