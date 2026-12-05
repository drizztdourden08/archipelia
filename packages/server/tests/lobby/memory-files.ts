/* @layer tests @kind helper */
import type { DataFiles } from '@archipelia/model';

const memory = (): DataFiles & { bytes: Map<string, Uint8Array> } => {
  const bytes = new Map<string, Uint8Array>();
  const json = new Map<string, unknown>();
  return {
    bytes,
    path: (rel = '') => `/data/${rel}`,
    exists: (rel) => Promise.resolve(bytes.has(rel) || json.has(rel)),
    readJson: <T,>(rel: string, fallback: T) => Promise.resolve(json.has(rel) ? (json.get(rel) as T) : fallback),
    writeJson: (rel, value) => Promise.resolve(void json.set(rel, value)),
    readText: () => Promise.resolve(null),
    writeText: () => Promise.resolve(),
    readBytes: (rel) => Promise.resolve(bytes.get(rel) ?? null),
    writeBytes: (rel, data) => Promise.resolve(void bytes.set(rel, data)),
    list: () => Promise.resolve([]),
    remove: (rel) => Promise.resolve(void [...bytes.keys()].filter((key) => key.startsWith(rel)).forEach((key) => bytes.delete(key))),
  };
};

export { memory };
