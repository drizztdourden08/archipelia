/* @layer protocol @kind logic */
import type { AdminMessage } from '../../admin/admin.type';

const parseAdminMessage = (text: string): AdminMessage | null => {
  try {
    const value: unknown = JSON.parse(text);
    if (typeof value !== 'object' || value === null || Array.isArray(value)) return null;
    const type = (value as Record<string, unknown>).type;
    return typeof type === 'string' ? { ...value, type } : null;
  } catch {
    return null;
  }
};

export { parseAdminMessage };
