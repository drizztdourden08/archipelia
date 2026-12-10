/* @layer protocol @kind logic */
import type { AdmissionMessage, ErrorMessage, LobbyFailed, LobbyProgress, LobbyState } from '../../messages/server.type';
import { JOIN_TEXT } from './join.constants';
import type { FollowContext, FollowHandlers, LinkMessage, LobbyLink } from './join.type';
import { joinStop } from './join-stop';

const onAdmission = (ctx: FollowContext, message: AdmissionMessage) => {
  if (message.state !== 'pending' && message.state !== 'approved') {
    ctx.fail(joinStop('refused', message.reason ?? JOIN_TEXT.refused));
    return;
  }
  if (message.state === 'approved') ctx.gate.approved();
  ctx.onEvent({ event: 'admission', state: message.state });
};

const onState = (ctx: FollowContext, message: LobbyState) => {
  if (message.phase !== ctx.seen.phase) ctx.onEvent({ event: 'phase', phase: message.phase });
  ctx.seen.phase = message.phase;
  const me = message.members.find((member) => member.id === ctx.me.id);
  for (const slot of me?.slots ?? []) {
    const note = `${slot.state}|${slot.reason ?? ''}`;
    if (ctx.seen.slots.get(slot.name) === note) continue;
    ctx.seen.slots.set(slot.name, note);
    ctx.onEvent({ event: 'slot', name: slot.name, state: slot.state, ...(slot.reason ? { reason: slot.reason } : {}) });
  }
};

const onProgress = (ctx: FollowContext, message: LobbyProgress | LobbyFailed) => {
  const text = message.type === 'lobby.failed' ? `${JOIN_TEXT.failed}${message.message}` : `${message.step} (${Math.round(message.fraction * 100)}%)`;
  ctx.onEvent({ event: 'progress', message: text });
};

const onError = (ctx: FollowContext, message: ErrorMessage) => {
  if (message.fatal) ctx.fail(joinStop(message.code === 'refused' ? 'refused' : 'failed', message.message));
  else ctx.onEvent({ event: 'progress', message: message.message });
};

const handlers: FollowHandlers = {
  admission: onAdmission,
  'lobby.state': onState,
  'lobby.progress': onProgress,
  'lobby.failed': onProgress,
  'lobby.started': (ctx, message) => ctx.done(message),
  error: onError,
};

const followLobby = (link: LobbyLink, ctx: FollowContext) => link.onMessage((message: LinkMessage) => {
  const handler = handlers[message.type] as ((context: FollowContext, input: LinkMessage) => void) | undefined;
  handler?.(ctx, message);
});

export { followLobby };
