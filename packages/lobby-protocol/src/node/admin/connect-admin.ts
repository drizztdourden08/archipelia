/* @layer protocol @kind logic */
import { parseServerUrl } from '../../admin/parse-server-url';
import type { AdminClient, ConnectAdminOptions } from './admin.type';
import { connectAdminLink } from './connect-admin-link';
import { createAdminClient } from './create-admin-client';

const connectAdmin = async ({ url, pin, token, timeoutMs }: ConnectAdminOptions): Promise<AdminClient> => {
  const target = parseServerUrl(url);
  if (!target) throw new Error('The address is not valid.');
  const link = await connectAdminLink(target, pin);
  try {
    return await createAdminClient(link, token, timeoutMs);
  } catch (error) {
    link.close();
    throw error;
  }
};

export { connectAdmin };
