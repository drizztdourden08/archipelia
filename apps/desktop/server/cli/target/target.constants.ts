/* @layer server @kind config */
const NO_SERVER = 'no-server';

const LOCAL_HOST = '127.0.0.1';

const START_HINT = 'Start it with "archipelia-server start", or "systemctl start archipelia-server" on a service install.';

const UNREACHABLE_CODES = ['ECONNREFUSED', 'ETIMEDOUT', 'EHOSTUNREACH', 'ENETUNREACH', 'ENOTFOUND', 'ECONNRESET'];

export { LOCAL_HOST, NO_SERVER, START_HINT, UNREACHABLE_CODES };
