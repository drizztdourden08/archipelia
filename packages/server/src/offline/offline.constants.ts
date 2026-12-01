/* @layer core @kind config */

const OFFLINE_ENV = 'ARCHIPELIA_OFFLINE';

const HOST_TOOLS_DIR_ENV = 'ARCHIPELIA_HOST_TOOLS_DIR';

const OFFLINE_MESSAGE = `Archipelia is offline (${OFFLINE_ENV}=1), so it makes no network request.`;

export { HOST_TOOLS_DIR_ENV, OFFLINE_ENV, OFFLINE_MESSAGE };
