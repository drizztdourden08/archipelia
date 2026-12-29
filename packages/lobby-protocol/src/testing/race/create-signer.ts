/* @layer testing @kind logic */
import type { RaceBegin, RaceReport } from '../../messages/race.type';
import { signedTextOf } from '../../proof/signed-text-of';

const createSigner = (signText: (text: string) => string, nonce: string) => {
  let counter = 0;
  return <Message extends RaceReport | RaceBegin>(message: Message) => {
    counter += 1;
    const body = { ...message, counter };
    return { ...body, sig: signText(signedTextOf(body, nonce)) };
  };
};

export { createSigner };
