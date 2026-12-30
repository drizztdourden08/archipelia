/* @layer core @kind logic */
import type { ProofQueueInput } from './home.type';

const createProofQueue = ({ compute, onProof }: ProofQueueInput) => {
  const done = new Map<string, string>();
  const waiting = new Set<string>();
  let busy = false;
  let closed = false;

  const drain = async () => {
    if (busy) return;
    busy = true;
    for (const code of waiting) {
      const proof = await compute(code).catch(() => null);
      if (waiting.delete(code) && proof !== null) {
        done.set(code, proof);
        onProof?.(code);
      }
    }
    busy = false;
  };

  const add = (code: string): void => {
    if (closed || done.has(code) || waiting.has(code)) return;
    waiting.add(code);
    void drain();
  };
  const drop = (code: string): void => {
    waiting.delete(code);
    done.delete(code);
  };
  const close = (): void => {
    closed = true;
    waiting.clear();
    done.clear();
  };

  return { add, drop, close, get: (code: string) => done.get(code) };
};

export { createProofQueue };
