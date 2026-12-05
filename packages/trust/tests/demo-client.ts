/* @layer tests @kind helper */
const client = {
  id: 'demo', name: 'Demo', homepage: 'https://example.com', games: ['Demo Game'], status: 'active',
  trust: { method: 'github-attestation', repo: 'owner/repo', workflow: '.github/workflows/release.yml', refs: ['refs/heads/main'], issuer: 'https://token.actions.githubusercontent.com' },
};

export { client };
