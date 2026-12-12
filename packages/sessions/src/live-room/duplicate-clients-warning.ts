/* @layer core @kind logic */
const duplicateClientsWarning = (name: string, clients: number | undefined): string | undefined =>
  clients !== undefined && clients > 1
    ? `${clients} game clients are connected to slot ${name}. The other client probably used the wrong slot name.`
    : undefined;

export { duplicateClientsWarning };
