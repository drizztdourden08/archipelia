/* @layer core @kind config */

const INSTALL_TIMEOUT_MS = 30 * 60 * 1000;

const UNKNOWN_VERSION = 'unknown';

const INSTALL_LOG = {
  skipped: (version: string) => `Archipelago requirements are already installed for ${version}.`,
  started: (version: string) => `Installing the Archipelago requirements for ${version}. This can take several minutes on a fresh server.`,
  done: 'The Archipelago requirements are installed.',
  failed: 'Installing the Archipelago requirements failed. The room was not started. Check the log above, fix the server, then run again.',
};

export { INSTALL_LOG, INSTALL_TIMEOUT_MS, UNKNOWN_VERSION };
