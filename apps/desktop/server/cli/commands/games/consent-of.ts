/* @layer server @kind logic */
import type { PackageConsent } from '@archipelia/catalog';
import type { Core } from '@archipelia/server';

const consentOf = (preview: Awaited<ReturnType<Core['catalog']['packages']>>): PackageConsent => ({
  sha256: preview.sha256, packages: preview.packages.map((entry) => entry.pin), ...(preview.sources ? { sources: preview.sources } : {}),
});

export { consentOf };
