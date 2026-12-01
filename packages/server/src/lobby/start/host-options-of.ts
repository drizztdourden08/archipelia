/* @layer core @kind logic */
import type { ReadyHostTool } from '../host-tools/host-tools.type';

const hostOptionsOf = (ready: ReadyHostTool[]): Record<string, string> =>
  Object.fromEntries(ready.map(({ tool, exePath }) => [tool.option, exePath]));

export { hostOptionsOf };
