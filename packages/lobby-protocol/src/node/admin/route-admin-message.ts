/* @layer protocol @kind logic */
import type { AdminMessage } from '../../admin/admin.type';
import type { TransportEvent } from '../transport/transport.type';
import { CLOSED_TEXT, REFUSED_TEXT } from './admin.constants';
import type { AdminHandler, RequestBook } from './admin.type';
import { createAdminError } from './create-admin-error';
import { parseAdminMessage } from './parse-admin-message';

const isAnswer = (message: AdminMessage): boolean => message.type === 'admin.reply' || message.type === 'admin.welcome';

const routeAdminMessage = (event: TransportEvent, book: RequestBook, handlers: ReadonlyMap<string, ReadonlySet<AdminHandler>>): void => {
  if (event.kind === 'close') return book.failAll(new Error(CLOSED_TEXT));
  const message = event.kind === 'text' ? parseAdminMessage(event.text) : null;
  if (!message) return undefined;
  if (message.type === 'error') return book.failAll(createAdminError(message, REFUSED_TEXT));
  if (isAnswer(message)) return book.settle(message);
  for (const handler of handlers.get(message.type) ?? []) handler(message);
  return undefined;
};

export { routeAdminMessage };
