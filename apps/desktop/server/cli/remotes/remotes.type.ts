/* @layer server @kind types */
type Remote = { url: string; pin: string; tokenFile: string };

type RemoteBook = Record<string, Remote>;

type RemoteInput = { url: string; pin: string; tokenFile: string };

export type { RemoteBook, RemoteInput };
