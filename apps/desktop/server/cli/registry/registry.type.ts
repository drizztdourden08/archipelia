/* @layer server @kind types */
import type { CommandInfo } from '../cli.type';

type Row = readonly [string, string];

type Found<T extends CommandInfo> = { spec: T; words: string[] };

export type { Found, Row };
