/* @layer core @kind types */
type SlotRequest = { name: string; game: string; yaml: string };

type AddSlotsRequest = { lobbyId: string; displayName: string | undefined; added: SlotRequest[] };

export type { AddSlotsRequest, SlotRequest };
