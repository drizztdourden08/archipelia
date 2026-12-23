/* @layer core @kind logic */
import { GITHUB_API_PREFIX } from './feed-sources.constants';

const withGithubToken = <U, I extends { headers?: unknown }, R>(request: (url: U, init?: I) => R, token: string | undefined): ((url: U, init?: I) => R) => {
  if (!token) return request;
  return (url, init) => {
    if (!String(url).startsWith(GITHUB_API_PREFIX)) return request(url, init);
    const headers = { ...(init?.headers as Record<string, string> | undefined), authorization: `Bearer ${token}` };
    return request(url, { ...init, headers } as unknown as I);
  };
};

export { withGithubToken };
