/* @layer renderer-app @kind logic */
const tagLabel = (tag: string): string => tag.replace(/^v(?=\d)/, '');

export { tagLabel };
