import { z } from 'zod';
const finite = z.number().finite();
const endpoint = z.object({ device: z.string(), port: z.string() }).nullable();
const portSchema = z.object({
  id: z.string(),
  enabled: z.boolean(),
  ip: z.string(),
  mask: z.string(),
  ipv6: z.string(),
  prefix6: finite.min(0).max(128),
  mode: z.enum(['access', 'trunk']),
  vlan: finite,
  allowed: z.array(finite),
  native: finite,
  parent: z.string().optional(),
  helper: z.string(),
  channel: finite,
  secure: z.string(),
});
const route = z.object({ network: z.string(), mask: z.string(), via: z.string() });
const dictionary = z.record(z.string(), z.string());
const deviceSchema = z.object({
  rackId: z.string().optional(),
  rackSlot: z.number().int().min(0).max(5).optional(),
  id: z.string(),
  kind: z.enum(['pc', 'switch', 'router', 'server', 'ap']),
  hostname: z.string(),
  ports: z.array(portSchema),
  gateway: z.string(),
  dns: z.string(),
  secret: z.string(),
  saved: z.boolean(),
  routes: z.array(route),
  routes6: z.array(route),
  records: dictionary,
  http: z.boolean(),
  pool: z
    .object({
      network: z.string(),
      mask: z.string(),
      gateway: z.string(),
      dns: z.string(),
      excluded: z.array(z.string()),
      leases: dictionary,
    })
    .optional(),
  mac: z.string(),
  macTable: dictionary,
  arp: dictionary,
  position: z.tuple([finite, finite, finite]),
  ssid: z.string(),
  password: z.string(),
  ssh: z.boolean(),
});
export const saveSchema = z.object({
  teachingPreview: z.boolean().optional(),
  journey: z
    .object({
      phase: z.enum(['prologue', 'briefing', 'invitation', 'training', 'completion', 'reveal', 'ending']),
      location: z.enum(['laboratory', 'concourse', 'address', 'enterprise', 'archive', 'campus', 'training']),
      pending: z.string().nullable(),
      storyDone: z.array(z.string()),
    })
    .optional(),
  attemptActive: z.boolean().optional(),
  attempts: z
    .record(
      z.string(),
      z.object({ points: z.number(), stars: z.number(), mistakes: z.number(), hints: z.number() }),
    )
    .optional(),
  dialogue: z.boolean().optional(),
  version: z.literal(1),
  mode: z.enum(['student', 'professor', 'freeplay']),
  level: z.string(),
  scene: z.string(),
  line: z.number().int().min(0),
  network: z.object({
    devices: z.array(deviceSchema),
    racks: z.array(z.object({ id: z.string(), position: z.tuple([finite, finite, finite]) })).optional(),
    cables: z.array(
      z.object({ id: z.string(), a: endpoint, b: endpoint, type: z.enum(['straight', 'cross']).optional() }),
    ),
    revision: finite,
    allocations: z
      .array(z.object({ name: z.string(), network: z.string(), mask: z.string(), hosts: finite }))
      .optional(),
    wireless: z
      .array(z.object({ client: z.string(), router: z.string(), ssid: z.string(), password: z.string() }))
      .optional(),
  }),
  events: z.array(z.string()),
  hints: z.array(z.number().int().min(1).max(3)),
  invalid: z.number().int().min(0),
  report: z.string(),
  completed: z.array(z.string()),
  ratings: z.record(z.string(), z.number().int().min(0).max(3)),
  history: z.array(z.string()),
  seenScenes: z.array(z.string()),
  flags: z.array(z.string()),
  console: z.record(
    z.string(),
    z.object({
      mode: z.enum(['user', 'privileged', 'config', 'interface', 'vlan', 'dhcp', 'line']),
      selected: z.string(),
      log: z.array(z.string()),
    }),
  ),
});
export function parseSave(input: unknown) {
  const save = saveSchema.parse(input);
  const ids = save.network.devices.map((d) => d.id);
  if (new Set(ids).size !== ids.length) throw Error('Duplicate devices');
  const occupied = new Set<string>();
  for (const c of save.network.cables)
    for (const e of [c.a, c.b])
      if (e) {
        if (
          !save.network.devices
            .find((d) => d.id === e.device)
            ?.ports.some((p) => p.id === e.port && !p.parent)
        )
          throw Error('Invalid cable endpoint');
        const key = e.device + '/' + e.port;
        if (occupied.has(key)) throw Error('Port occupied twice');
        occupied.add(key);
      }
  return save;
}
