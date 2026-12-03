/* @layer tests @kind test */
type Upload = { name: string; cookie: string };

const redirect = (location: string) => new Response(null, { status: 302, headers: { location } });

const logResponse = (log: Buffer, range: string | null) => {
  if (log.length === 0) return new Response('Logfile logs/x.txt does not exist. Likely a crash during spinup.');
  const from = range ? Number(range.replace('bytes=', '').replace('-', '')) : 0;
  return new Response(log.subarray(from), { status: range ? 206 : 200 });
};

const uploadResponse = (uploads: Upload[], seed: string, init: RequestInit, headers: Headers) => {
  const file = (init.body as FormData).get('file') as File;
  uploads.push({ name: file.name, cookie: headers.get('cookie') ?? '' });
  return redirect(`/seed/${seed}`);
};

const statusResponse = (lastPort: number, stopped: boolean) => {
  const activity = stopped ? Date.now() - 3 * 3600 * 1000 : Date.now();
  return Response.json({ tracker: 't', players: [], last_port: lastPort, last_activity: new Date(activity).toUTCString(), timeout: 7200, downloads: [] });
};

export { logResponse, redirect, statusResponse, uploadResponse };
