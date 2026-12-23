/* @layer core @kind logic */
import { treeUrl } from './tree-url';
import { GithubLimitError } from './source/github-limit-error';
import { limitUntil } from './source/limit-until';
import type { IndexSource } from './index-source.type';
import type { TreeFile, TreeNode, TreeResponse } from './fetch-tree.type';
import { INDEX_DIR, INDEX_FILE, INDEX_TIMEOUT_MS, ROOT_FILES } from './fetch-tree.constants';

const getTree = async (request: typeof fetch, url: string) => {
  const res = await request(url, { headers: { accept: 'application/vnd.github+json' }, signal: AbortSignal.timeout(INDEX_TIMEOUT_MS) });
  const limit = limitUntil(res, Date.now());
  if (limit !== undefined) {
    await res.body?.cancel();
    throw new GithubLimitError(limit);
  }
  if (!res.ok) throw new Error(`index tree: HTTP ${res.status}`);
  return (await res.json()) as TreeResponse;
};

const isIndexFile = (e: TreeNode) => e.type === 'blob' && (INDEX_FILE.test(e.path) || ROOT_FILES.has(e.path));

const walkFoldersOfTruncatedTree = async (source: IndexSource, request: typeof fetch) => {
  const root = await getTree(request, treeUrl(source, source.ref, false));
  if (root.truncated) throw new Error('index tree: GitHub truncated the root listing');
  const dir = root.tree.find((e) => e.type === 'tree' && e.path === INDEX_DIR);
  if (!dir) throw new Error('index tree: the index folder is missing');
  const inner = await getTree(request, treeUrl(source, dir.sha, false));
  if (inner.truncated) throw new Error('index tree: GitHub truncated the index folder');
  return [...root.tree, ...inner.tree.map((e) => ({ ...e, path: `${INDEX_DIR}/${e.path}` }))];
};

const fetchIndexTree = async (source: IndexSource, request: typeof fetch = fetch) => {
  const body = await getTree(request, treeUrl(source));
  const nodes = body.truncated ? await walkFoldersOfTruncatedTree(source, request) : body.tree;
  return nodes.filter(isIndexFile).map((e): TreeFile => ({ path: e.path, sha: e.sha }));
};

export { fetchIndexTree };
