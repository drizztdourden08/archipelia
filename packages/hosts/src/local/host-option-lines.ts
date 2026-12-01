/* @layer core @kind logic */

type OptionTree = { value?: string; children: Map<string, OptionTree> };

const treeOf = (options: Record<string, string>): OptionTree => {
  const root: OptionTree = { children: new Map() };
  for (const [path, value] of Object.entries(options)) {
    let node = root;
    for (const key of path.split('.')) {
      const next = node.children.get(key) ?? { children: new Map() };
      node.children.set(key, next);
      node = next;
    }
    node.value = value;
  }
  return root;
};

const linesOf = (node: OptionTree, depth: number): string[] =>
  [...node.children].flatMap(([key, child]) => {
    const pad = '  '.repeat(depth);
    if (child.value !== undefined) return [`${pad}${key}: ${JSON.stringify(child.value)}`];
    return [`${pad}${key}:`, ...linesOf(child, depth + 1)];
  });

const hostOptionLines = (options: Record<string, string>): string[] => linesOf(treeOf(options), 0);

export { hostOptionLines };
