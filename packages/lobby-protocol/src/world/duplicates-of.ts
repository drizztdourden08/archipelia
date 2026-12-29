/* @layer protocol @kind logic */

const duplicatesOf = <Value>(values: readonly Value[]): Value[] =>
  values.filter((value, index) => values.indexOf(value) !== index);

export { duplicatesOf };
