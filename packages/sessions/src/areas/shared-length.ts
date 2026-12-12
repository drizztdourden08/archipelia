/* @layer core @kind logic */
const sharedLength = (members: readonly (readonly string[])[]): number => {
  const first = members[0] ?? [];
  const limit = Math.min(...members.map((words) => words.length)) - 1;
  let size = 1;
  while (size < limit && members.every((words) => words[size] === first[size])) size += 1;
  return size;
};

export { sharedLength };
