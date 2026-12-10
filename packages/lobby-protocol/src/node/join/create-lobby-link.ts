/* @layer protocol @kind logic */
import { decodeMessage } from '../../codec/decode-message';
import { DEFAULT_LIMITS } from '../../protocol/protocol.constants';
import type { Transport } from '../transport/transport.type';
import { JOIN_TEXT, REPLY_TIMEOUT_MS, UPLOAD_TIMEOUT_MS } from './join.constants';
import type { LinkMessage, LobbyLink } from './join.type';
import { createWaiterBook } from './create-waiter-book';
import { replyTo } from './reply-to';

type Parsed = { message: LinkMessage | null; unreadable?: { re: number; reason: string } };

const rawReplyId = (text: string): number | undefined => {
  try {
    const value: unknown = JSON.parse(text);
    const re = typeof value === 'object' && value !== null ? (value as { re?: unknown }).re : undefined;
    return typeof re === 'number' ? re : undefined;
  } catch {
    return undefined;
  }
};

const parse = (text: string): Parsed => {
  const outcome = decodeMessage(text, { direction: 's2c', maxBytes: DEFAULT_LIMITS.maxMessageBytes });
  if (outcome.ok) return { message: outcome.known ? outcome.message : null };
  const re = rawReplyId(text);
  return re === undefined ? { message: null } : { message: null, unreadable: { re, reason: outcome.failure.message } };
};

const isFatal = (message: LinkMessage) => message.type === 'error' && message.fatal;

const createLobbyLink = (transport: Transport): LobbyLink => {
  const book = createWaiterBook();
  const listeners = new Set<(message: LinkMessage) => void>();
  const closers: ((code: number) => void)[] = [];
  let seq = 0;

  transport.listen((event) => {
    if (event.kind === 'close') {
      book.closeAll();
      for (const closer of closers) closer(event.code);
      return;
    }
    const parsed = event.kind === 'text' ? parse(event.text) : { message: null };
    if (parsed.unreadable) book.failReply(parsed.unreadable.re, new Error(`${JOIN_TEXT.unreadable}${parsed.unreadable.reason}`));
    const { message } = parsed;
    if (!message) return;
    for (const listener of listeners) listener(message);
    book.take(message);
  });

  const send = (message: Record<string, unknown>) => transport.send(JSON.stringify(message));

  const onMessage = (listener: (message: LinkMessage) => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  const request = (message: Record<string, unknown>) => {
    seq += 1;
    const id = seq;
    const reply = book.waitFor((answer) => replyTo(answer) === id || isFatal(answer), REPLY_TIMEOUT_MS, id);
    send({ ...message, seq: id });
    return reply;
  };

  const stream = async (message: Record<string, unknown>, isEnd: (message: LinkMessage) => boolean, accept: (part: LinkMessage) => boolean) => {
    seq += 1;
    const id = seq;
    const parts: LinkMessage[] = [];
    let refuse: (error: Error) => void = () => undefined;
    const refused = new Promise<never>((_resolve, reject) => { refuse = reject; });
    const stop = onMessage((part) => {
      if (replyTo(part) !== id || isEnd(part)) return;
      if (accept(part)) parts.push(part);
      else refuse(new Error(JOIN_TEXT.badFile));
    });
    const end = book.waitFor((answer) => (replyTo(answer) === id && isEnd(answer)) || isFatal(answer), UPLOAD_TIMEOUT_MS, id);
    end.catch(() => undefined);
    send({ ...message, seq: id });
    try {
      const last = await Promise.race([end, refused]);
      return [...parts, last];
    } finally {
      stop();
    }
  };

  return { send, request, stream, waitFor: book.waitFor, onMessage, onClose: (listener) => closers.push(listener), close: (code) => transport.close(code) };
};

export { createLobbyLink };
