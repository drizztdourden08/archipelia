/* @layer core @kind logic */

const roomPassword = ({ passwordRef }: { readonly passwordRef?: string }): string | undefined => (passwordRef === '' ? undefined : passwordRef);

export { roomPassword };
