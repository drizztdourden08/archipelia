/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { handleHostTool } from './handle-host-tool';
import { handleIdentity } from './handle-identity';
import { handleReport } from './handle-report';
import type { RaceRequest } from './race.type';

const handleRace = (ctx: LobbyContext, ref: MemberRef, message: RaceRequest): Promise<Failure | null> => {
  if (message.type === 'identity.proof') return handleIdentity(ctx, ref, message);
  if (message.type === 'race.report') return handleReport(ctx, ref, message);
  return handleHostTool(ctx, ref, message);
};

export { handleRace };
