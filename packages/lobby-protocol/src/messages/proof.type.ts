/* @layer protocol @kind types */
import type { BuildPlatform, IdentityAlgorithm } from '../protocol/proof.type';

type IdentityKey = { alg: IdentityAlgorithm; publicKey: string };

type IdentityChallenge = { nonce: string };

type IdentityProof = { type: 'identity.proof'; seq?: number; signature: string };

type Signed = { counter?: number; sig?: string };

type BuildRange = { file: string; offset: number; length: number };

type ChallengeBase = { type: 'build.challenge'; id: string; nonce: string; deadlineMs: number };

type BuildChallenge =
  | (ChallengeBase & { method: 'ranges'; ranges: BuildRange[] })
  | (ChallengeBase & { method: 'android-key' });

type AnswerBase = { type: 'build.answer'; seq?: number; re: string };

type BuildAnswer =
  | (AnswerBase & { method: 'ranges'; hash: string })
  | (AnswerBase & { method: 'android-key'; chain: string[] });

type BuildListRef = { url: string; platforms: BuildPlatform[]; androidSigners?: string[] };

export type {
  BuildAnswer,
  BuildChallenge,
  BuildListRef,
  BuildRange,
  IdentityChallenge,
  IdentityKey,
  IdentityProof,
  Signed,
};
