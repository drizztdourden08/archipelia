/* @layer renderer-app @kind types */
type ReviewJoinRequest = { port: number; runName: string };

type ReviewJoinResult = { ok: boolean; failure: string; checked: number };

export type { ReviewJoinRequest, ReviewJoinResult };
