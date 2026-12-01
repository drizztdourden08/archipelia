/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import { isText } from './is-text';
import { parseHostToolAsset } from './parse-host-tool-asset';
import { HOST_TOOL_EXE, HOST_TOOL_ID, HOST_TOOL_OPTION, HOST_TOOL_PLATFORMS } from './parse-host-tools.constants';
import type { HostTool } from './registry.type';

const parseAssets = (value: unknown): HostTool['assets'] | null => {
  if (!isRecord(value)) return null;
  const assets: HostTool['assets'] = {};
  for (const [platform, raw] of Object.entries(value)) {
    const known = HOST_TOOL_PLATFORMS.find((name) => name === platform);
    const asset = parseHostToolAsset(raw);
    if (!known || !asset) return null;
    assets[known] = asset;
  }
  return Object.keys(assets).length > 0 ? assets : null;
};

const parseHostTool = (value: unknown): HostTool | null => {
  if (!isRecord(value)) return null;
  const { id, version, option, exe } = value;
  if (!isText(id) || !HOST_TOOL_ID.test(id) || !isText(version)) return null;
  if (!isText(option) || !HOST_TOOL_OPTION.test(option) || !isText(exe) || !HOST_TOOL_EXE.test(exe)) return null;
  const assets = parseAssets(value.assets);
  return assets && { id, version, option, exe, assets };
};

const parseHostTools = (value: unknown): HostTool[] | null => {
  if (!Array.isArray(value)) return null;
  const tools = value.map(parseHostTool);
  const valid = tools.filter((tool): tool is HostTool => tool !== null);
  const ids = valid.map((tool) => tool.id);
  if (valid.length !== tools.length || new Set(ids).size !== ids.length) return null;
  return valid;
};

export { parseHostTools };
