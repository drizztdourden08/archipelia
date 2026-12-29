/* @layer core @kind logic */
import { OWN_COPY_SLOT, SLOT_NAME_MAX, SLOT_NAME_UNSAFE } from './race-rooms.constants';

const baseName = (displayName: string): string =>
  displayName.replace(SLOT_NAME_UNSAFE, '').trim().slice(0, SLOT_NAME_MAX).trim() || OWN_COPY_SLOT;

const freeName = (base: string, taken: ReadonlySet<string>): string => {
  let name = base;
  for (let count = 2; taken.has(name); count += 1) name = `${base.slice(0, SLOT_NAME_MAX - String(count).length)}${count}`;
  return name;
};

const racerSlotNames = (displayNames: readonly string[]): string[] => {
  const taken = new Set<string>();
  return displayNames.map((displayName) => {
    const name = freeName(baseName(displayName), taken);
    taken.add(name);
    return name;
  });
};

export { racerSlotNames };
