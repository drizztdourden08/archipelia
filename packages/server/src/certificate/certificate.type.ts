/* @layer core @kind types */
type SubjectNames = { host: string; dns: string[]; ips: string[] };

type MadeCertificate = { key: string; cert: string };

type CertificateSlot = { keyFile: string; certFile: string; validDays: number; names: () => SubjectNames };

export type { CertificateSlot, MadeCertificate, SubjectNames };
