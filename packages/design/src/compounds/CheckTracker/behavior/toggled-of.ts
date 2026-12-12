/* @layer renderer-app @kind logic */
const toggledOf = (keys: readonly string[], key: string): string[] => (keys.includes(key) ? keys.filter((one) => one !== key) : [...keys, key]);

export { toggledOf };
