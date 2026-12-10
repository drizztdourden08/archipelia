/* @layer protocol @kind logic */
import type { AdminMessage } from '../../admin/admin.type';

const createAdminError = (message: AdminMessage, fallback: string): Error => {
  const text = String(message.error ?? message.message ?? fallback);
  return typeof message.code === 'string' ? Object.assign(new Error(text), { code: message.code }) : new Error(text);
};

export { createAdminError };
