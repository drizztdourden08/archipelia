/* @layer renderer-app @kind logic */
const initialOf = (name: string): string => name.trim().charAt(0).toUpperCase() || '?';

export { initialOf };
