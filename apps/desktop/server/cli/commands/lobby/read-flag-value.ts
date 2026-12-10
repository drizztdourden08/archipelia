/* @layer server @kind logic */
import { FLAG_WORDS } from './lobby-set.constants';

const readFlagValue = (key: string, value: string): boolean => {
  const word = value.toLowerCase();
  if (!Object.hasOwn(FLAG_WORDS, word)) throw new Error(`${key} must be true or false.`);
  return FLAG_WORDS[word] === true;
};

export { readFlagValue };
