/* @layer server @kind types */

type GameRow = { apworld: string; game: string; version: string; source: string };

type AvailableRow = GameRow & { installed: boolean };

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

type Official = Pick<EntryRow, 'apworld' | 'game' | 'source'>;

type Named = Pick<EntryRow, 'apworld' | 'game' | 'displayName' | 'source'>;

type Chosen = { apworld: string; kind: 'official' | 'index' };

export type { AvailableRow, Chosen, EntryRow, GameRow, InstallSource, Named, Official, PackageListing, PackageRow, SearchResult, ShowResult, Wanted, YamlReportRow };
