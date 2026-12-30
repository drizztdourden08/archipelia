/* @layer core @kind types */
import type { Lobby } from '@archipelia/model';

type HomeDeps = { answer: () => Promise<string>; roomPorts: () => Promise<number[]> };

type HomeRoute = { home: HomeDeps; upgraded: () => void };

type HomeAnswerInput = {
  cert: string | Buffer;
  lobbies: () => Promise<Lobby[]>;
  watch: (listener: (lobby: Lobby) => void) => () => void;
  rounds?: number;
  onProof?: (code: string) => void;
};

type ProofQueueInput = { compute: (code: string) => Promise<string>; onProof?: (code: string) => void };

export type { HomeAnswerInput, HomeDeps, HomeRoute, ProofQueueInput };
