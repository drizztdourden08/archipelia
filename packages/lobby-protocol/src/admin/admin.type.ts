/* @layer protocol @kind types */
type ServerTarget = { secure: boolean; host: string; port: number };

type AdminMessage = Record<string, unknown> & { type: string };

export type { AdminMessage, ServerTarget };
