/* @layer core @kind types */
import type { Lobby } from '@archipelia/model';

type HomeDeps = { answer: () => Promise<string>; roomPorts: () => Promise<number[]> };

type HomeRoute = { home: HomeDeps; upgraded: () => void };

type HomeAnswerInput = { cert: string | Buffer; lobbies: () => Promise<Lobby[]>; rounds?: number };

export type { HomeAnswerInput, HomeDeps, HomeRoute };
