/* @layer core @kind logic */
import { MAIN_SHARE, SHARED_AREA } from './areas.constants';

const mainGroupsOf = (members: string[][]): string[][][] => {
  const bySecond = new Map<string, string[][]>();
  members.filter((words) => words.length > 2).forEach((words) => {
    const second = words[1] ?? '';
    bySecond.set(second, [...(bySecond.get(second) ?? []), words]);
  });
  const main = [...bySecond.values()].find((group) => group.length >= SHARED_AREA && group.length >= members.length * MAIN_SHARE);
  if (!main || main.length === members.length) return [members];
  return [main, members.filter((words) => !main.includes(words))];
};

export { mainGroupsOf };
