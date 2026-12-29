/* @layer core @kind logic */
import type { Failure, Hello, PlayHello } from '@drizztdourden08/archipelia-lobby-protocol';
import { negotiateProtocol } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import { settleLobby } from '../checks/settle-lobby';
import type { LobbyContext } from '../lobby-context.type';
import type { LobbyLink, MemberRef, Outcome } from '../lobby-service.type';
import { kindOf } from '../state/kind-of';
import { rejectionOf } from '../state/rejection-of';
import { addMember } from './add-member';
import { assessClient } from './assess-client';
import { checkAccess } from './check-access';
import { checkInstalled } from './check-installed';
import { checkJoinHello } from './check-join-hello';
import { findLobby } from './find-lobby';
import type { JoinHello } from './join-lobby.type';
import { protocolGate } from './protocol-gate';
import { readHello } from './read-hello';
import { resumeMember } from './resume-member';

const enter = async (ctx: LobbyContext, run: () => Promise<Outcome<MemberRef>>): Promise<Outcome<MemberRef>> => {
  try {
    return await run();
  } catch (error) {
    const failure = rejectionOf(error);
    if (failure) return { ok: false, failure };
    throw error;
  }
};

const refusalOf = async (ctx: LobbyContext, lobby: Lobby, offered: Hello | PlayHello, hello: JoinHello): Promise<Failure | null> => {
  const version = hello.protocolVersion;
  const refused = protocolGate(lobby, version) ?? checkAccess(lobby, hello) ?? checkJoinHello(lobby, offered, version);
  return refused ?? (hello.resume ? null : checkInstalled(ctx.deps, lobby, hello));
};

const joinLobby = async (ctx: LobbyContext, offered: Hello | PlayHello, link: LobbyLink): Promise<Outcome<MemberRef>> => {
  const negotiated = negotiateProtocol(offered.protocol.versions);
  if (!negotiated.ok) return negotiated;
  const found = await findLobby(ctx.book, offered.lobby);
  if (!found.ok) return found;
  const lobby = found.value;
  const hello = readHello(offered, kindOf(lobby), negotiated.version);
  const failure = await refusalOf(ctx, lobby, offered, hello);
  if (failure) return { ok: false, failure };
  const assessed = await assessClient(hello, ctx.deps.trust, ctx.now());
  const join = async () => {
    const current = (await ctx.book.get(lobby.id)) ?? lobby;
    return hello.resume ? resumeMember(ctx, { lobby: current, hello, link, assessed, token: hello.resume }) : addMember(ctx, { lobby: current, hello, link, assessed });
  };
  const result = await ctx.queue(`settle:${lobby.id}`, () => enter(ctx, join));
  if (result.ok) await settleLobby(ctx, lobby.id);
  return result;
};

export { joinLobby };
