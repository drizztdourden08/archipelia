/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { RELAY_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import { settled, startSeek } from './seek-kit';

const fullOf = (letter: string): string => Buffer.alloc(RELAY_MAX_BYTES, letter).toString('base64');

describe('I-266 relayed messages', { tags: ['critical'] }, () => {
  test('a 48 KB message reaches one player or all, and the byte budget drops the excess', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob']);
    const [host, ann, bob] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob')] as const;
    host.client.send({ type: 'relay.send', seq: 2, to: ann.id, data: fullOf('a') });
    host.client.send({ type: 'relay.send', seq: 3, data: fullOf('b') });
    await settled(host, 4);
    advance(1000);
    host.client.send({ type: 'relay.send', seq: 5, data: fullOf('c') });
    await settled(host, 6);
    advance(500);
    host.client.send({ type: 'relay.send', seq: 7, data: fullOf('d') });

    expect(await ann.client.next('relay.message')).toEqual({ type: 'relay.message', from: host.id, to: ann.id, data: fullOf('a') });
    expect(await ann.client.next('relay.message')).toEqual({ type: 'relay.message', from: host.id, data: fullOf('d') });
    expect(await bob.client.next('relay.message')).toEqual({ type: 'relay.message', from: host.id, data: fullOf('d') });

    host.client.send({ type: 'relay.send', seq: 8, to: host.id, data: fullOf('e') });
    expect(await host.client.next('error')).toMatchObject({ code: 'bad-message', re: 8 });
    await stop();
  });
});
