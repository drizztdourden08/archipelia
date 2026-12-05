/* @layer core @kind logic */
import { compareVersions } from '@archipelia/engine';
import type { InstalledGame } from '@archipelia/model';
import type { Latest } from './catalog-service.type';

const raiseLatest = (latest: Latest | undefined, installed: InstalledGame): void => {
  const tag = installed.release?.tag.replace(/^v(?=\d)/, '');
  const entry = latest?.entries.find((candidate) => candidate.apworld === installed.apworld && candidate.source !== 'official');
  const listed = entry?.firstParty;
  if (!tag || !entry || !listed) return;
  if (listed.appVersion && compareVersions(tag, listed.appVersion) <= 0) return;
  entry.firstParty = { ...listed, appVersion: tag };
};

export { raiseLatest };
