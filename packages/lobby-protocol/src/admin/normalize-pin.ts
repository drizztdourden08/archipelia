/* @layer protocol @kind logic */
import { PIN_SEPARATORS } from './admin.constants';

const normalizePin = (value: string): string => value.replace(PIN_SEPARATORS, '').toLowerCase();

export { normalizePin };
