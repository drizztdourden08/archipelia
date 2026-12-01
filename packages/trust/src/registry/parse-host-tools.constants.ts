/* @layer core @kind config */
import type { HostToolPlatform } from './registry.type';

const HOST_TOOL_ID = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const HOST_TOOL_OPTION = /^[A-Za-z_][A-Za-z0-9_]*(\.[A-Za-z_][A-Za-z0-9_]*)*$/;

const HOST_TOOL_EXE = /^[^/\\]+$/;

const HOST_TOOL_URL = /^https:\/\/.+\.(zip|tar\.gz|tgz)$/;

const SHA256_HEX = /^[0-9a-f]{64}$/;

const HOST_TOOL_PLATFORMS: HostToolPlatform[] = ['win32', 'linux', 'darwin'];

export { HOST_TOOL_EXE, HOST_TOOL_ID, HOST_TOOL_OPTION, HOST_TOOL_PLATFORMS, HOST_TOOL_URL, SHA256_HEX };
