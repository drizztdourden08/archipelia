/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { memberRoomHost } from '../../src/lobby/start/member-room-host';

const LOCAL = { kind: 'local', port: 38285 } as const;
const NIC = '10.162.0.2';

describe('K1 the room host a member is given', { tags: ['critical'] }, () => {
  test('is the configured public host for every member', () => {
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: 'play.example.org', reachedHost: '192.168.1.20' })).toBe('play.example.org');
  });

  test('is the host the member used to reach the lobby when no public host is set', () => {
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: undefined, reachedHost: '34.47.45.53' })).toBe('34.47.45.53');
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: undefined, reachedHost: '192.168.1.20' })).toBe('192.168.1.20');
  });

  test('is the address of the network card when the member came on loopback or sent no host', () => {
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: undefined, reachedHost: '127.0.0.1' })).toBe(NIC);
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: undefined, reachedHost: 'localhost' })).toBe(NIC);
    expect(memberRoomHost({ target: LOCAL, roomHost: NIC, publicHost: undefined, reachedHost: undefined })).toBe(NIC);
  });

  test('stays loopback for a room bound to loopback', () => {
    expect(memberRoomHost({ target: LOCAL, roomHost: '127.0.0.1', publicHost: 'play.example.org', reachedHost: '34.47.45.53' })).toBe('127.0.0.1');
  });

  test('is never changed for a remote machine or a website', () => {
    expect(memberRoomHost({ target: { kind: 'remote', serverId: 's1' }, roomHost: 'ap.example.org', publicHost: 'play.example.org', reachedHost: '34.47.45.53' })).toBe('ap.example.org');
    expect(memberRoomHost({ target: { kind: 'archipelago-gg' }, roomHost: 'archipelago.gg', publicHost: undefined, reachedHost: '34.47.45.53' })).toBe('archipelago.gg');
  });
});
