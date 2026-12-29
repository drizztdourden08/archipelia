/* @layer core @kind logic */
import { ACCESS_MODES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { AccessPatch } from '../../../lobby/access/access.type';
import type { AdminHandler } from '../admin.type';
import { readText } from '../options/read-text';

const modeOf = (value: unknown): AccessPatch['mode'] => {
  const mode = ACCESS_MODES.find((candidate) => candidate === value);
  if (value !== undefined && !mode) throw new Error(`mode must be one of ${ACCESS_MODES.join(', ')}`);
  return mode;
};

const entriesOf = (name: string, value: unknown): string[] | undefined => {
  if (value === undefined) return undefined;
  if (!Array.isArray(value)) throw new Error(`${name} must be a list of addresses`);
  return value.map((entry) => readText(name, entry));
};

const patchOf = (request: Record<string, unknown>): AccessPatch => {
  const mode = modeOf(request.mode);
  const allow = entriesOf('allow', request.allow);
  const deny = entriesOf('deny', request.deny);
  const password = request.password === undefined ? undefined : readText('password', request.password);
  return { ...(mode ? { mode } : {}), ...(allow ? { allow } : {}), ...(deny ? { deny } : {}), ...(password ? { password } : {}) };
};

const accessCalls: Record<string, AdminHandler> = {
  'access.get': ({ service }) => service.access.get(),
  'access.set': ({ service }, request) => service.access.set(patchOf(request)),
};

export { accessCalls };
