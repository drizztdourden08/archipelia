/* @layer electron-main @kind config */
const MISSING_TOKEN = 'The admin token of this server is missing from the vault. Add the server again.';

const BAD_ENTRY = 'The server needs a label and an address.';

const BAD_PIN = 'The pin is 64 hexadecimal digits, with or without colons.';

const NOT_LISTED = 'This Archipelia server is not in the list.';

const BAD_OPTIONS = 'The network options are not valid.';

const BAD_ACCESS = 'The server did not answer who may open a lobby.';

const PRODUCT_NAME = 'Archipelia';

const RETRY_FIRST_MS = 5000;

const RETRY_MAX_MS = 60000;

const HOME_TLS_FAILED = 'the home network certificate could not be set up, so the lobby server listens without TLS';

const HOME_CERTIFICATE = {
  keyFile: 'tls/home-key.pem',
  certFile: 'tls/home-cert.pem',
  validDays: 365,
  names: () => ({ host: PRODUCT_NAME, dns: [], ips: [] }),
};

export { BAD_ACCESS, BAD_ENTRY, BAD_OPTIONS, BAD_PIN, HOME_CERTIFICATE, HOME_TLS_FAILED, MISSING_TOKEN, NOT_LISTED, PRODUCT_NAME, RETRY_FIRST_MS, RETRY_MAX_MS };
