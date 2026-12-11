// Slot layout for the rack diagram (CALCULATOR-PAGE.md §3): how many U slots to draw, how many devices fit in the
// drawing, and how many are left over for the "… ×N" label. DOM-free so it is unit-tested.
export const SLOT_CAP = 60;
export interface SlotLayout { slots: number; perDevice: number; drawn: number; more: number }

export function rackSlots(rackU: number, serverU: number, servers: number, cap = SLOT_CAP): SlotLayout {
  const limit = Number.isFinite(cap) ? Math.min(SLOT_CAP, Math.floor(cap)) : SLOT_CAP;
  const rack = Number.isFinite(rackU) ? Math.floor(rackU) : 0;
  const slots = Math.max(1, Math.min(rack, limit));
  const perDevice = serverU > 0 && Number.isFinite(serverU) ? Math.ceil(serverU) : 1;
  const count = Number.isFinite(servers) ? Math.max(0, Math.floor(servers)) : 0;
  const drawn = rack > 0 && serverU > 0 && Number.isFinite(serverU) ? Math.min(count, Math.floor(slots / perDevice)) : 0;
  return { slots, perDevice, drawn, more: count - drawn };
}
