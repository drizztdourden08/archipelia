/* @layer core @kind types */
import type { AdminDeps } from '../listener.type';

type AdminEvent = { type: string } & Record<string, unknown>;

type Upload = { fileName: string; size: number; sha256: string; bytes: Uint8Array; received: number };

type UploadStore = {
  begin: (fileName: string, size: number, sha256: string) => string;
  chunk: (uploadId: string, offset: number, data: Uint8Array) => number;
  take: (uploadId: string) => { fileName: string; bytes: Uint8Array };
  forget: (uploadId: string) => void;
  clear: () => void;
};

type AdminSession = {
  emit: (event: AdminEvent) => void;
  uploads: UploadStore;
  follows: Map<string, () => void>;
  close: () => void;
};

type AdminHandler = (deps: AdminDeps, request: Record<string, unknown>, session: AdminSession) => Promise<unknown>;

type AdminReply = { type: 'admin.reply'; re?: number; ok: boolean; result?: unknown; error?: string };

export type { AdminEvent, AdminHandler, AdminReply, AdminSession, Upload, UploadStore };
