/* @layer tests @kind test */
import { ChildProcess } from 'node:child_process';
import { describe, expect, test } from 'vitest';
import { createLogHub } from '../src/local/log-hub';
import { waitForListening } from '../src/local/wait-for-listening';

describe('I-271 a local room counts as hosted only once it listens', { tags: ['critical'] }, () => {
  test('a process that prints the hosting line and then exits is not hosted', async () => {
    const hub = createLogHub();
    const child = new ChildProcess();
    const hosted = waitForListening(child, hub);
    hub.push('Hosting game at 0.0.0.0:38281 (No password)');
    child.emit('exit', 1);
    await expect(hosted).rejects.toThrow('exited with code 1 before hosting');
  });
});
