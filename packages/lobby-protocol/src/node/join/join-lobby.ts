/* @layer protocol @kind logic */
import type { LobbyStarted, Welcome } from '../../messages/server.type';
import { checkLobby } from './check-lobby';
import { createLobbyLink } from './create-lobby-link';
import { createReadyGate } from './create-ready-gate';
import { fetchSlotFiles } from './fetch-slot-files';
import { followLobby } from './follow-lobby';
import { helloOf } from './hello-of';
import { IDLE_CLOSE_CODE, JOIN_TEXT, KEEP_ALIVE_TIMING, RESUME_LOST } from './join.constants';
import type { FollowContext, JoinLobbyOptions, JoinOutcome, LinkMessage } from './join.type';
import { joinStop } from './join-stop';
import { keepAlive } from './keep-alive';
import { uploadFiles } from './upload-files';

const welcomeOf = async (reply: Promise<LinkMessage>, resuming: boolean): Promise<Welcome> => {
  const welcome = await reply;
  if (welcome.type === 'error') throw joinStop('failed', welcome.message, resuming && RESUME_LOST.includes(welcome.code));
  if (welcome.type !== 'welcome') throw joinStop('failed', JOIN_TEXT.noReply);
  return welcome;
};

const joinLobby = async ({ transport, spec, uploads, client, onEvent, signal }: JoinLobbyOptions): Promise<JoinOutcome> => {
  const link = createLobbyLink(transport);
  const stopPing = keepAlive(transport, KEEP_ALIVE_TIMING, () => transport.close(IDLE_CLOSE_CODE));
  const leave = () => {
    link.send({ type: 'leave' });
    link.close();
  };
  signal?.addEventListener('abort', leave, { once: true });
  try {
    const lobby = await checkLobby(link, spec.code, client);
    onEvent({ event: 'connected', lobby: lobby.lobbyName, ap: lobby.ap });
    const gate = createReadyGate(link);
    const me: FollowContext['me'] = {};
    const started = new Promise<LobbyStarted>((done, fail) => {
      followLobby(link, { onEvent, gate, me, seen: { slots: new Map() }, fail, done });
      link.onClose(() => fail(new Error(JOIN_TEXT.closed)));
    });
    started.catch(() => undefined);
    const welcome = await welcomeOf(link.request(helloOf(spec, client, lobby.ap)), spec.token !== undefined);
    me.id = welcome.member.id;
    onEvent({ event: 'welcome', admission: welcome.member.admission === 'approved' ? 'approved' : 'pending', token: welcome.member.token });
    if (welcome.member.admission === 'approved') gate.approved();
    await uploadFiles(link, welcome.need, uploads, welcome.limits.chunkBytes);
    for (const file of uploads.filter((entry) => welcome.need.includes(entry.sha256))) onEvent({ event: 'uploaded', kind: file.kind, sha256: file.sha256 });
    gate.uploaded();
    const result = await started;
    onEvent({ event: 'started', seed: result.seed });
    return { started: result, files: await fetchSlotFiles(link, result, spec.slots.map((slot) => slot.name), onEvent) };
  } finally {
    stopPing();
    signal?.removeEventListener('abort', leave);
    link.close();
  }
};

export { joinLobby };
