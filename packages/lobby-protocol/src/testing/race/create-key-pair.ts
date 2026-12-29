/* @layer testing @kind logic */
import { generateKeyPairSync, sign } from 'node:crypto';

const createKeyPair = () => {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const x = publicKey.export({ format: 'jwk' }).x ?? '';
  const signText = (text: string) => sign(null, Buffer.from(text, 'utf8'), privateKey).toString('base64url');
  return { x, signText };
};

export { createKeyPair };
