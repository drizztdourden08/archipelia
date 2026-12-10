/* @layer protocol @kind types */
import type { AdminMessage } from '../../admin/admin.type';
import type { TransportEvent } from '../transport/transport.type';

type AdminLink = {
  send: (text: string) => void;
  close: () => void;
  listen: (handler: (event: TransportEvent) => void) => void;
};

type Waiter = { resolve: (message: AdminMessage) => void; reject: (error: Error) => void; timer: NodeJS.Timeout };

type RequestBook = {
  request: (body: Record<string, unknown>, timeoutMs?: number) => Promise<AdminMessage>;
  settle: (message: AdminMessage) => void;
  failAll: (error: Error) => void;
  alive: () => boolean;
};

type AdminHandler = (message: AdminMessage) => void;

type ConnectAdminOptions = { url: string; token: string; pin?: string; timeoutMs?: number };

type AdminClient = {
  welcome: AdminMessage;
  call: (type: string, params?: Record<string, unknown>, options?: { timeoutMs?: number }) => Promise<unknown>;
  on: (type: string, handler: AdminHandler) => () => void;
  close: () => void;
  alive: () => boolean;
};

export type { AdminClient, AdminHandler, AdminLink, ConnectAdminOptions, RequestBook, Waiter };
