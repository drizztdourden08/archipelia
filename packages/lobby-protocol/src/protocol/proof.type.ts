/* @layer protocol @kind types */
import type {
  BUILD_METHODS,
  BUILD_OUTCOMES,
  BUILD_PLATFORMS,
  BUILD_RULES,
  IDENTITY_ALGORITHMS,
  IDENTITY_STATES,
  RESERVED_CAPABILITIES,
  RESERVED_PLAYS,
} from './proof.constants';

type IdentityAlgorithm = (typeof IDENTITY_ALGORITHMS)[number];
type IdentityState = (typeof IDENTITY_STATES)[number];
type BuildMethod = (typeof BUILD_METHODS)[number];
type BuildOutcome = (typeof BUILD_OUTCOMES)[number];
type BuildRule = (typeof BUILD_RULES)[number];
type BuildPlatform = (typeof BUILD_PLATFORMS)[number];
type ReservedCapability = (typeof RESERVED_CAPABILITIES)[keyof typeof RESERVED_CAPABILITIES];
type ReservedPlay = (typeof RESERVED_PLAYS)[number];

export type {
  BuildMethod,
  BuildOutcome,
  BuildPlatform,
  BuildRule,
  IdentityAlgorithm,
  IdentityState,
  ReservedCapability,
  ReservedPlay,
};
