/* @layer renderer-app @kind logic */
import { LINE_BREAKS } from './splice-text.constants';

const spliceText = (value: string, start: number, end: number, text: string): string =>
  `${value.slice(0, start)}${text.replace(LINE_BREAKS, '\n')}${value.slice(end)}`;

export { spliceText };
