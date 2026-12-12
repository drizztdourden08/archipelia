/* @layer core @kind types */
type PasswordOwner = { readonly id: string; readonly options: { readonly server: { readonly passwordRef?: string } } };

export type { PasswordOwner };
