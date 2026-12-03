/* @layer tests @kind test */
import { logResponse, redirect, statusResponse, uploadResponse } from './fake-gg-responses';

type FakeOptions = { failPort?: boolean; wakePort?: number };

const createFakeGgSite = ({ failPort = false, wakePort }: FakeOptions = {}) => {
  const base = 'https://gg.test';
  const owner = '0f0f0f0f-0f0f-4f0f-8f0f-0f0f0f0f0f0f';
  const seed = 'c2VlZA';
  const room = 'cm9vbQ';
  const site = { base, owner, room, commands: [] as string[], uploads: [] as { name: string; cookie: string }[], stopped: wakePort !== undefined };
  let log = Buffer.from(wakePort === undefined ? '' : '[t]: Hosting game at gg.test:38281\n[t]: Drizzt sent Strawberry to Drizzt\n', 'utf8');
  let port = 38281;
  let statusCalls = 0;

  const appendLog = (text: string) => { log = Buffer.concat([log, Buffer.from(text, 'utf8')]); };

  const roomCommand = (body: string) => {
    const cmd = new URLSearchParams(body).get('cmd') ?? '';
    site.commands.push(cmd);
    if (cmd.startsWith('/option password ')) appendLog(`[t]: Set option password to ${cmd.slice(17)}\n`);
    if (cmd === '/exit') site.stopped = true;
    return redirect(`/room/${room}`);
  };

  const lastPortOf = (hosting: boolean) => {
    if (failPort) return -1;
    if (wakePort !== undefined) return port;
    return hosting ? 38281 : 0;
  };

  const status = () => {
    statusCalls += 1;
    const hosting = statusCalls >= 2;
    if (hosting && !failPort && !log.includes('Hosting')) appendLog('[t]: Hosting game at gg.test:38281\n');
    const lastPort = lastPortOf(hosting);
    return statusResponse(lastPort, site.stopped);
  };

  const roomPage = () => {
    if (site.stopped && wakePort !== undefined) {
      site.stopped = false;
      port = wakePort;
      appendLog(`[t]: Hosting game at gg.test:${wakePort}\n`);
    }
    return new Response('<html></html>');
  };


  const routeRoom = (path: string, init: RequestInit, headers: Headers) => {
    if (path === `/room/${room}`) return init.method === 'POST' ? roomCommand(String(init.body)) : roomPage();
    if (path === `/api/room_status/${room}`) return status();
    if (path === `/log/${room}`) return logResponse(log, headers.get('range'));
    return new Response('not found', { status: 404 });
  };

  const route = (url: URL, init: RequestInit = {}) => {
    const headers = new Headers(init.headers);
    const path = url.pathname;
    if (path === `/session/${owner}`) return new Response('ok', { headers: { 'set-cookie': 'session=owner-cookie; Path=/' } });
    if (path === '/uploads' && init.method === 'POST') return uploadResponse(site.uploads, seed, init, headers);
    if (path === `/new_room/${seed}`) return redirect(`/room/${room}`);
    return routeRoom(path, init, headers);
  };

  const respond: typeof fetch = (input, init) => Promise.resolve(route(new URL(String(input)), init));

  return Object.assign(site, { appendLog, fetch: respond });
};

export { createFakeGgSite };
