/* @layer server @kind types */
import type { InstallRequest } from '@archipelia/catalog';

type GameRow = { apworld: string; game: string; version: string; source: string };

type EntryRow = { apworld: string; game: string; displayName: string; source: string; stability: string; tags: string[]; versions: string[] };

type SearchResult = { apVersion: string; fetchedAt: number; entries: EntryRow[] };

type OptionRow = { key: string; kind?: string; default?: unknown };

type ShowResult = { apworld: string; game: string; version: string; options: OptionRow[]; presets: string[] };

type PackageRow = { name: string; version: string; pin: string };

type PackageListing = { packages: PackageRow[] };

type InstallSource = { kind: 'file'; path: string } | { kind: 'id'; id: string };

type YamlIssueRow = { document: number; name?: string; message: string };

type YamlReportRow = { ok: boolean; issues: YamlIssueRow[] };

type Wanted = Record<string, unknown>;

type CatalogRequest = Exclude<InstallRequest, { kind: 'file' }>;

export type { CatalogRequest, EntryRow, GameRow, InstallSource, OptionRow, PackageListing, PackageRow, SearchResult, ShowResult, Wanted, YamlIssueRow, YamlReportRow };
