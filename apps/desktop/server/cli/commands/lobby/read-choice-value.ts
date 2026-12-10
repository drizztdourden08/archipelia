/* @layer server @kind logic */
const readChoiceValue = <T extends string>(key: string, value: string, choices: readonly T[]): T => {
  const found = choices.find((choice) => choice === value.toLowerCase());
  if (found === undefined) throw new Error(`${key} must be one of ${choices.join(', ')}.`);
  return found;
};

export { readChoiceValue };
