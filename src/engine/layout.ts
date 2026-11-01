import { getDevice, type Network, type Device, type Port } from './network';
export interface Rack {
  id: string;
  position: [number, number, number];
}
export const RACK_SLOTS = 6;
export function portAnchor(d: Device, p: Port): [number, number, number] {
  const ports = d.ports.filter((p) => !p.parent),
    index = ports.findIndex((q) => q.id === p.id),
    x = (index - (ports.length - 1) / 2) * 0.17;
  return [
    d.position[0] + (d.kind === 'pc' ? 0.72 : x),
    d.position[1] + (d.kind === 'pc' ? 0.95 : d.kind === 'server' ? 1.3 : 1.13),
    d.position[2] + (d.kind === 'pc' ? 0.185 : d.kind === 'server' ? 0.395 : 0.51),
  ];
}
export function mount(n: Network, id: string, rackId: string, slot: number) {
  const d = getDevice(n, id),
    r = n.racks?.find((r) => r.id === rackId);
  if (
    !d ||
    !r ||
    !['router', 'switch'].includes(d.kind) ||
    !Number.isInteger(slot) ||
    slot < 0 ||
    slot >= RACK_SLOTS
  )
    return 'Choose a router or switch, a rack and a valid slot.';
  if (n.devices.some((q) => q.id !== id && q.rackId === rackId && q.rackSlot === slot))
    return 'This rack slot is occupied.';
  d.rackId = rackId;
  d.rackSlot = slot;
  d.position = [r.position[0], r.position[1] - 0.48 + slot * 0.5, r.position[2]];
  return null;
}
export function moveRack(n: Network, id: string, dx: number, dz: number) {
  const r = n.racks?.find((r) => r.id === id);
  if (!r) return;
  r.position[0] += dx;
  r.position[2] += dz;
  for (const d of n.devices.filter((d) => d.rackId === id)) mount(n, d.id, id, d.rackSlot || 0);
}
export function unmount(n: Network, id: string) {
  const d = getDevice(n, id);
  if (!d) return;
  const r = n.racks?.find((r) => r.id === d.rackId);
  d.position = [(r?.position[0] || 0) - 3, 0, r?.position[2] || 0];
  delete d.rackId;
  delete d.rackSlot;
}
