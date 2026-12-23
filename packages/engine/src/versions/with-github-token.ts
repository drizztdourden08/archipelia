/* @layer core @kind logic */
import { GITHUB_API_PREFIX } from './feed-sources.constants';

const urlOf = (input: Parameters<typeof fetch>[0]): string => (input instanceof Request ? input.url : String(input));

const withGithubToken = (request: typeof fetch, token: string | undefined): typeof fetch => {
  if (!token) return request;
  return (input, init) => {
    if (!urlOf(input).startsWith(GITHUB_API_PREFIX)) return request(input, init);
    const headers = { ...Object.fromEntries(new Headers(init?.headers)), authorization: `Bearer ${token}` };
    return request(input, { ...init, headers });
  };
};

export { withGithubToken };
