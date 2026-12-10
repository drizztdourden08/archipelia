/* @layer server @kind config */
const REMOTES_FILE = 'remotes.json';

const REMOTES_FOLDER = 'archipelia';

const REMOTE_NAME = /^[A-Za-z0-9][\w.-]*$/;

const OWNER_ONLY = 0o600;

export { OWNER_ONLY, REMOTE_NAME, REMOTES_FILE, REMOTES_FOLDER };
