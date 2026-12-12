/* @layer renderer-app @kind logic */
const batchLinesOf = (text: string): string[] =>
  text.split(/\r\n|\r|\n/).map((line) => line.trim()).filter((line) => line !== '');

export { batchLinesOf };
