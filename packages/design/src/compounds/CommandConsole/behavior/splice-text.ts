/* @layer renderer-app @kind logic */
const LINE_BREAKS = /\r\n|\r/g;

const spliceText = (value: string, start: number, end: number, text: string): string =>
  `${value.slice(0, start)}${text.replace(LINE_BREAKS, '\n')}${value.slice(end)}`;

export { spliceText };
