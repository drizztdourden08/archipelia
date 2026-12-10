/* @layer core @kind logic */
import { parseAllDocuments } from 'yaml';
import type { InstalledGame } from '@archipelia/model';
import { checkDocument } from './check-document';
import { documentText } from './document-text';
import type { YamlIssue, YamlReport } from './yaml.type';

const checkYamlText = (yaml: string, installed: InstalledGame[]): YamlReport => {
  const documents = parseAllDocuments(yaml).filter((document) => document.contents !== null || document.errors.length > 0);
  if (documents.length === 0) return { ok: false, issues: [{ document: 1, message: 'The YAML holds no player file.' }], slots: [] };
  const issues: YamlIssue[] = [];
  const slots: YamlReport['slots'] = [];
  documents.forEach((document, index) => {
    const checked = checkDocument(document, documentText(yaml, document), installed);
    for (const message of checked.issues) issues.push({ document: index + 1, ...(checked.name ? { name: checked.name } : {}), message });
    if (checked.slot && checked.issues.length === 0) slots.push(checked.slot);
  });
  return { ok: issues.length === 0, issues, slots };
};

export { checkYamlText };
