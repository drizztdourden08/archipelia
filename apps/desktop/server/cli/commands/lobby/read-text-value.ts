/* @layer server @kind logic */
import { TEXT_LIMIT } from './lobby-set.constants';

const readTextValue = (key: string, value: string): string => {
  if (value === '' || value.length > TEXT_LIMIT) throw new Error(`${key} must be text of 1 to ${TEXT_LIMIT} characters.`);
  return value;
};

export { readTextValue };
