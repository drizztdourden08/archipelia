/* @layer protocol @kind logic */
import { CLOSED_TEXT, REFUSED_TEXT } from './admin.constants';
import type { AdminClient, AdminHandler, AdminLink } from './admin.type';
import { createAdminError } from './create-admin-error';
import { createRequestBook } from './create-request-book';
import { routeAdminMessage } from './route-admin-message';

const createAdminClient = async (link: AdminLink, token: string, timeoutMs?: number): Promise<AdminClient> => {
  const book = createRequestBook(link, timeoutMs);
  const handlers = new Map<string, Set<AdminHandler>>();
  link.listen((event) => routeAdminMessage(event, book, handlers));

  const welcome = await book.request({ type: 'admin.hello', token });
  const call: AdminClient['call'] = async (type, params = {}, options = {}) => {
    const reply = await book.request({ ...params, type }, options.timeoutMs);
    if (reply.ok !== true) throw createAdminError(reply, REFUSED_TEXT);
    return reply.result;
  };
  const on: AdminClient['on'] = (type, handler) => {
    const set = handlers.get(type) ?? new Set<AdminHandler>();
    set.add(handler);
    handlers.set(type, set);
    return () => void set.delete(handler);
  };
  const close = () => {
    book.failAll(new Error(CLOSED_TEXT));
    link.close();
  };
  return { welcome, call, on, close, alive: book.alive };
};

export { createAdminClient };
