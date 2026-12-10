/* @layer electron-main @kind config */
const UNTRUSTED = 'The server uses a certificate your computer does not know. Check the fingerprint with the server owner, then trust it.';
const CHANGED = 'The certificate of this server is not the one you trusted. Trust the new one only if the server owner changed it.';

export { CHANGED, UNTRUSTED };
