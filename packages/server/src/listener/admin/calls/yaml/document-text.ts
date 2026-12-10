/* @layer core @kind logic */
import type { Document } from 'yaml';

const documentText = (source: string, document: Document.Parsed): string => {
  const [start, , end] = document.range;
  const body = source.slice(start, end).replace(/^---[^\n]*\n?/, '').trim();
  return `${body}\n`;
};

export { documentText };
