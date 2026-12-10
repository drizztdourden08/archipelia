/* @layer protocol @kind types */
type ServerTarget = { secure: boolean; host: string; port: number };

type AdminMessage = Record<string, unknown> & { type: string };

type JoinAddress = { target: ServerTarget } | { problem: string };

export type { AdminMessage, JoinAddress, ServerTarget };
