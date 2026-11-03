import { useWindows } from '../windows';
import { useDemo } from '../engine/demo';
import { useTeachingDemo } from '../engine/teachingDemo';
import { PlacementPanel } from './PlacementPanel';
import { DevicePdus } from './PduPanel';
import { useDemoAction } from './DemoActionOverlay';
import { WirelessSettings } from './Activities';
import { useState, useEffect } from 'react';
import { useGame } from '../store';
import {
  getDevice,
  validHost,
  prefix,
  ipNumber,
  ipv6Number,
  ping,
  resolve,
  requestLease,
  type Port,
} from '../engine/network';
import { prompt, freshConsole } from '../engine/cli';
export function DevicePanel({ deviceId, initialTab }: { deviceId?: string; initialTab?: string }) {
  const s = useGame(),
    d = getDevice(s.network, deviceId || s.selected);
  const wm = useWindows(),
    id = deviceId || s.selected;
  const cue = useDemoAction();
  const [tab, setTab] = useState(initialTab || 'info'),
    [command, setCommand] = useState(''),
    [destination, setDestination] = useState(''),
    [web, setWeb] = useState('archive.netvrse.test'),
    [response, setResponse] = useState(''),
    [template, setTemplate] = useState('hostname'),
    [value, setValue] = useState('');
  const professorLabel = useDemo((x) => x.label),
    teachingDemo = useTeachingDemo();
  const demoLabel = teachingDemo.active
    ? teachingDemo.steps[Math.max(0, teachingDemo.index - 1)]?.label || ''
    : professorLabel;
  useEffect(() => {
    if ((s.mode !== 'professor' && !teachingDemo.active) || initialTab) return;
    if (/Configure|Apply .+ (gateway|dns) settings/i.test(demoLabel)) setTab('config');
    else if (/http|records|pool|ssid|password/i.test(demoLabel)) setTab('services');
  }, [demoLabel, s.mode, teachingDemo.active]);
  useEffect(() => {
    if (wm.drafts[id] !== undefined) setCommand(wm.drafts[id]);
  }, [wm.drafts[id]]);
  useEffect(() => {
    const g = wm.generators[id];
    if (g) {
      setTemplate(g.template);
      setValue(g.value);
    }
  }, [wm.generators[id]]);
  if (!d) return <p>Select a device in the world.</p>;
  const run = (text: string) => {
    useGame.setState({ selected: d.id });
    s.command(text);
    setCommand('');
    useWindows.setState({ drafts: { ...useWindows.getState().drafts, [d.id]: '' } });
  };
  const diagnose = () => {
    let result = '',
      success = false;
    s.mutate((n) => {
      const response = ping(n, d.id, destination);
      result = response.message;
      success = response.ok;
    }, 'Diagnostic completed.');
    setResponse(result);
    if (success) s.event('network-test');
  };
  const visit = () => {
    let message = '';
    s.mutate((n) => {
      const dns = ipNumber(web) !== null ? { ok: true, address: web, message: '' } : resolve(n, d.id, web);
      if (!dns.ok || !dns.address) {
        message = dns.message;
        return;
      }
      const result = ping(n, d.id, dns.address);
      const server = n.devices.find((x) => x.ports.some((p) => p.ip === dns.address));
      message = result.ok
        ? server?.http
          ? 'HTTP 200 • The archive is online.'
          : 'Connection refused • HTTP service is disabled.'
        : result.message;
    });
    setResponse(message);
    if (message.startsWith('HTTP 200')) s.event('web');
  };
  const cli = s.console[d.id] || freshConsole();
  const templates: Record<string, { syntax: string; mode: string; description: string }> = {
    'show interfaces': {
      syntax: 'show interfaces',
      mode: 'Privileged EXEC',
      description: 'Read current interface addresses and administrative status.',
    },
    'show running-config': {
      syntax: 'show running-config',
      mode: 'Privileged EXEC',
      description: 'Inspect active settings; this does not save them.',
    },
    'show startup-config': {
      syntax: 'show startup-config',
      mode: 'Privileged EXEC',
      description: 'Inspect whether configuration is saved and unchanged.',
    },
    'show mac address-table': {
      syntax: 'show mac address-table',
      mode: 'Privileged EXEC',
      description: 'Inspect source MAC locations learned from real traffic.',
    },
    enable: {
      syntax: 'enable',
      mode: 'User EXEC',
      description: 'Enter privileged EXEC mode. The prompt changes from > to #.',
    },
    'configure terminal': {
      syntax: 'configure terminal',
      mode: 'Privileged EXEC',
      description: 'Enter the area for changing device settings.',
    },
    'no shutdown': {
      syntax: 'no shutdown',
      mode: 'Interface configuration',
      description: 'Allow this interface to operate.',
    },
    end: { syntax: 'end', mode: 'Configuration', description: 'Return to privileged EXEC mode.' },
    save: {
      syntax: 'copy running-config startup-config',
      mode: 'Privileged EXEC',
      description: 'Keep the running settings as startup configuration.',
    },
    'enable secret': {
      syntax: `enable secret ${value}`,
      mode: 'Global configuration',
      description: 'Set the administrative secret chosen for this exercise.',
    },
    hostname: {
      syntax: `hostname ${value}`,
      mode: 'Global configuration',
      description: 'Assign the device name you selected.',
    },
    interface: {
      syntax: `interface ${value}`,
      mode: 'Global configuration',
      description: 'Enter a physical interface or subinterface work area.',
    },
    address: {
      syntax: `ip address ${value}`,
      mode: 'Interface configuration',
      description: 'Enter your selected IPv4 address and dotted mask, separated by a space.',
    },
    gateway: {
      syntax: `ip default-gateway ${value}`,
      mode: 'Global configuration',
      description: 'Set a switch management default gateway.',
    },
    route: {
      syntax: `ip route ${value}`,
      mode: 'Global configuration',
      description: 'Enter network, mask and next hop. Return routes are separate.',
    },
    trunk: {
      syntax: `switchport trunk allowed vlan ${value}`,
      mode: 'Interface configuration',
      description: 'Enter your chosen comma-separated VLAN list.',
    },
    helper: {
      syntax: `ip helper-address ${value}`,
      mode: 'Interface configuration',
      description: 'Set the selected DHCP server address on the relay interface.',
    },
    ping: {
      syntax: `ping ${value}`,
      mode: 'EXEC / PC',
      description: 'Send an echo request and verify its return path.',
    },
    tracert: {
      syntax: `tracert ${value}`,
      mode: 'PC',
      description: 'Trace the routers used to reach the destination.',
    },
    'ipv6 route': {
      syntax: `ipv6 route ${value}`,
      mode: 'Global configuration',
      description: 'Choose the IPv6 destination prefix and next hop.',
    },
    'ip ssh version 2': {
      syntax: 'ip ssh version 2',
      mode: 'Global configuration',
      description: 'Use SSH version 2 for remote administration.',
    },
  };
  return (
    <>
      <div className="device-heading">
        <div className={`hardware-icon ${d.kind}`}>▰</div>
        <div>
          <h2>{d.hostname}</h2>
          <p>
            {d.id} · {d.kind.toUpperCase()} · {d.saved ? 'Configuration saved' : 'Unsaved configuration'}
          </p>
        </div>
      </div>
      <div className="tabs">
        {[
          'info',
          'config',
          'placement',
          'terminal',
          'diagnostics',
          'services',
          'generator',
          ...(s.mode === 'freeplay' ? ['pdu'] : []),
        ].map((t) => (
          <button
            key={t}
            data-demo-control={`tab:${t}`}
            className={t === tab ? 'active' : ''}
            onClick={() => {
              setTab(t);
              s.event(`device-tab:${d.id}:${t}`);
              if (t === 'terminal') s.event(`terminal-open:${d.id}`);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {tab === 'info' && (
        <>
          <div className="info-grid">
            <div>
              <small>Hardware address</small>
              <b>{d.mac}</b>
            </div>
            <div>
              <small>Default gateway</small>
              <b>{d.gateway || 'Not configured'}</b>
            </div>
            <div>
              <small>DNS server</small>
              <b>{d.dns || 'Not configured'}</b>
            </div>
            <div>
              <small>Physical sockets</small>
              <b>{d.ports.filter((p) => !p.parent).length}</b>
            </div>
          </div>
          <h3>Ethernet interfaces</h3>
          {d.ports.map((p) => (
            <div className="port-row" key={p.id}>
              <span>
                <b>{p.id}</b>
                <small>
                  {p.ip || 'Unassigned'} · {p.enabled ? 'enabled' : 'disabled'}
                </small>
              </span>
              {!p.parent && (
                <button
                  data-demo-control={`port:${p.id}`}
                  onClick={() => s.snap({ device: d.id, port: p.id })}
                >
                  {s.held ? 'Attach connector' : 'Inspect socket'}
                </button>
              )}
            </div>
          ))}
          <p className="muted">
            Socket lights describe the physical link. IP reachability also depends on addresses, VLANs,
            routing and a return path.
          </p>
        </>
      )}
      {tab === 'config' && (
        <>
          <p className="muted">
            Configure this device. Values are your choices; SIGNAL never fills in a solution.
          </p>
          {d.ports.map((p) => (
            <PortEditor
              key={`${d.id}/${p.id}/${JSON.stringify(p)}`}
              deviceId={d.id}
              port={p}
              forceOpen={!!cue?.label.includes(`Configure ${d.id} / ${p.id} using`)}
            />
          ))}
          <form
            key={`${d.id}:${d.gateway}:${d.dns}`}
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget),
                gateway = String(f.get('gateway')),
                dns = String(f.get('dns'));
              if ((gateway && ipNumber(gateway) === null) || (dns && ipNumber(dns) === null)) {
                setResponse('Invalid gateway or DNS IPv4 address.');
                s.mistake();
                return;
              }
              s.mutate((n) => Object.assign(getDevice(n, d.id), { gateway, dns, saved: false }));
              setResponse('Host settings applied.');
            }}
          >
            <h3>Host settings</h3>
            <label>
              Default gateway
              <input name="gateway" defaultValue={d.gateway} />
            </label>
            <label>
              DNS server
              <input name="dns" defaultValue={d.dns} />
            </label>
            <button className="primary" data-demo-control="host:apply">
              Apply host settings
            </button>
          </form>
          <button
            onClick={() => {
              s.mutate((n) => {
                setResponse(requestLease(n, d.id).message);
              });
              s.event('lease-request');
            }}
          >
            Request DHCP lease
          </button>
        </>
      )}
      {tab === 'placement' && <PlacementPanel />}
      {tab === 'terminal' && (
        <>
          <div className="terminal" role="log" aria-label="Console output">
            <span className="terminal-title">
              NETVRSE SIMULATED {d.kind === 'pc' || d.kind === 'server' ? 'PC COMMAND PROMPT' : 'IOS CONSOLE'}
            </span>
            <p>Commands run only inside the game.</p>
            {cli.log.map((l, i) => (
              <div
                key={i}
                data-demo-command={l.startsWith('> ') ? l.slice(2) : undefined}
                className={
                  cue?.command && cue.device === d.id && l === `> ${cue.command}` ? 'demo-command-echo' : ''
                }
              >
                {l}
              </div>
            ))}
            <span className="cursor">{prompt(s.network, d.id, cli)}</span>
          </div>
          <form
            className="command-line"
            onSubmit={(e) => {
              e.preventDefault();
              run(command);
            }}
          >
            <input
              aria-label="Console command"
              data-demo-control="terminal:command"
              value={command}
              onChange={(e) => {
                setCommand(e.target.value);
                useWindows.setState({ drafts: { ...wm.drafts, [id]: e.target.value } });
              }}
              placeholder="Enter a supported command"
              autoComplete="off"
            />
            <button className="primary" data-demo-control="terminal:execute">
              Execute
            </button>
          </form>
          <div className="chips">
            {(d.kind === 'pc' || d.kind === 'server'
              ? ['hostname', 'ipconfig /all', 'arp -a', 'ipconfig /renew']
              : [
                  'enable',
                  'configure terminal',
                  'end',
                  'show ip interface brief',
                  'show ip route',
                  'show mac address-table',
                  'copy running-config startup-config',
                ]
            ).map((c) => (
              <button key={c} onClick={() => setCommand(c)}>
                {c}
              </button>
            ))}
          </div>
        </>
      )}
      {tab === 'pdu' && s.mode === 'freeplay' && <DevicePdus device={d.id} />}
      {tab === 'diagnostics' && (
        <>
          <h3>Send a packet</h3>
          <label>
            Destination IPv4 or IPv6
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Enter an address from your work order"
            />
          </label>
          <button className="primary" onClick={diagnose}>
            Run ping & trace
          </button>
          <h3>Local browser</h3>
          <label>
            Hostname or IPv4
            <input value={web} onChange={(e) => setWeb(e.target.value)} />
          </label>
          <button onClick={visit}>Open address</button>
          <h3>Address resolution</h3>
          <pre>{JSON.stringify(d.arp, null, 2)}</pre>
          <h3>Learned MAC table</h3>
          <pre>{JSON.stringify(d.macTable, null, 2)}</pre>
        </>
      )}
      {tab === 'services' && (
        <>
          <WirelessSettings id={d.id} />
          <label className="toggle">
            <input
              type="checkbox"
              data-demo-control="http:enabled"
              checked={d.http}
              onChange={(e) =>
                s.mutate((n) => {
                  getDevice(n, d.id).http = e.target.checked;
                })
              }
            />{' '}
            HTTP service enabled
          </label>
          {d.kind === 'server' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const f = new FormData(e.currentTarget),
                  name = String(f.get('name')).toLowerCase(),
                  ip = String(f.get('address'));
                if (!name || ipNumber(ip) === null) {
                  setResponse('Enter a name and valid IPv4 address.');
                  return;
                }
                s.mutate((n) => {
                  getDevice(n, d.id).records[name] = ip;
                });
                setResponse('DNS A record updated.');
              }}
            >
              <h3>DNS A records</h3>
              {Object.entries(d.records).map(([name, ip]) => (
                <p key={name}>
                  {name} → {ip}
                </p>
              ))}
              <label>
                Record name
                <input name="name" placeholder="hostname.example.test" />
              </label>
              <label>
                IPv4 address
                <input name="address" placeholder="Address you selected" />
              </label>
              <button className="primary" data-demo-control="dns:save">
                Save A record
              </button>
            </form>
          )}
          <h3 data-demo-control="pool:state">DHCP pool</h3>
          <p className="muted">
            Configure router DHCP pools using the IOS console. Leases shown here are generated by the network
            engine.
          </p>
          <pre>{JSON.stringify(d.pool || { status: 'No pool configured' }, null, 2)}</pre>
          <h3>Routes</h3>
          <pre>{JSON.stringify(d.routes, null, 2)}</pre>
        </>
      )}
      {tab === 'generator' && (
        <>
          <h3>Command Generator</h3>
          <label>
            Command
            <select
              data-demo-control="generator:template"
              value={template}
              onChange={(e) => {
                setTemplate(e.target.value);
                useWindows.setState({
                  generators: { ...wm.generators, [id]: { template: e.target.value, value } },
                });
              }}
            >
              {Object.keys(templates)
                .filter(
                  (k) =>
                    s.level !== 'L01' ||
                    [
                      'enable',
                      'configure terminal',
                      'hostname',
                      'enable secret',
                      'end',
                      'save',
                      'ping',
                      'tracert',
                      'show interfaces',
                      'show running-config',
                      'show startup-config',
                      'show mac address-table',
                    ].includes(k),
                )
                .map((k) => (
                  <option key={k}>{k}</option>
                ))}
            </select>
          </label>
          <label>
            Your parameter values
            <input
              data-demo-control="generator:parameter"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                useWindows.setState({
                  generators: { ...wm.generators, [id]: { template, value: e.target.value } },
                });
              }}
            />
          </label>
          <small>Required mode: {templates[template].mode}</small>
          <p>
            A parameter is the value you supply after a command keyword.{' '}
            {template === 'hostname'
              ? 'For hostname, enter the device name you want to assign.'
              : template === 'enable secret'
                ? 'For enable secret, enter the privileged-access password you want stored.'
                : template === 'ping' || template === 'tracert'
                  ? 'For this diagnostic, enter the destination IP address.'
                  : 'Commands such as enable, configure terminal, end and save need no parameter in this generator.'}{' '}
            Copy prepares the command; Execute performs it in the current mode.
          </p>
          <p>{templates[template].description}</p>
          <pre>{templates[template].syntax}</pre>
          <button
            data-demo-control="generator:copy"
            onClick={() => {
              useWindows.setState({ drafts: { ...wm.drafts, [id]: templates[template].syntax } });
              s.event(`generator-copy:${d.id}:${templates[template].syntax}`);
              setTab('terminal');
            }}
          >
            Copy to terminal
          </button>
          <button
            className="primary"
            data-demo-control="generator:execute"
            onClick={() => run(templates[template].syntax)}
          >
            Execute
          </button>
        </>
      )}
      {response && (
        <div className="response" role="status">
          {response}
        </div>
      )}
    </>
  );
}
function PortEditor({ deviceId, port: p, forceOpen }: { deviceId: string; port: Port; forceOpen?: boolean }) {
  const s = useGame();
  const [error, setError] = useState('');
  return (
    <details
      data-demo-interface={p.id}
      open={forceOpen || undefined}
      onToggle={(e) => {
        if (e.currentTarget.open) s.event(`port-editor-open:${deviceId}:${p.id}`);
      }}
    >
      <summary>
        {p.id}{' '}
        <span>
          {p.ip || 'No IPv4'} · {p.enabled ? 'Enabled' : 'Disabled'}
        </span>
      </summary>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            ip = String(f.get('ip')),
            mask = String(f.get('mask')),
            ipv6 = String(f.get('ipv6')),
            prefix6 = Number(f.get('prefix6')),
            vlan = Number(f.get('vlan')),
            allowed = String(f.get('allowed')).split(',').filter(Boolean).map(Number),
            native = Number(f.get('native')),
            helper = String(f.get('helper'));
          if (
            (ip && !validHost(ip, mask)) ||
            prefix(mask) < 0 ||
            (ipv6 && ipv6Number(ipv6) === null) ||
            prefix6 < 0 ||
            prefix6 > 128 ||
            [vlan, native, ...allowed].some((v) => !Number.isInteger(v) || v < 1 || v > 4094) ||
            (helper && ipNumber(helper) === null)
          ) {
            setError('Invalid address, mask, prefix, VLAN or helper. No changes applied.');
            s.mistake();
            return;
          }
          s.mutate((n) => {
            const d = getDevice(n, deviceId);
            Object.assign(
              d.ports.find((q) => q.id === p.id)!,
              {
                ip,
                mask,
                ipv6,
                prefix6,
                vlan,
                allowed,
                native,
                helper,
                enabled: f.get('enabled') === 'on',
                mode: f.get('mode'),
                channel: Number(f.get('channel')),
                secure: String(f.get('secure')),
              },
            );
            d.saved = false;
          });
          setError('Settings applied.');
        }}
      >
        <div className="form-grid">
          <label>
            IPv4 address
            <input name="ip" defaultValue={p.ip} />
          </label>
          <label>
            Subnet mask
            <input name="mask" defaultValue={p.mask} />
          </label>
          <label>
            IPv6 address
            <input name="ipv6" defaultValue={p.ipv6} />
          </label>
          <label>
            IPv6 prefix length
            <input name="prefix6" type="number" defaultValue={p.prefix6} />
          </label>
          <label>
            Switchport mode
            <select name="mode" defaultValue={p.mode}>
              <option>access</option>
              <option>trunk</option>
            </select>
          </label>
          <label>
            Access / tagged VLAN
            <input name="vlan" type="number" defaultValue={p.vlan} />
          </label>
          <label>
            Allowed VLANs
            <input name="allowed" defaultValue={p.allowed.join(',')} />
          </label>
          <label>
            Native VLAN
            <input name="native" type="number" defaultValue={p.native} />
          </label>
          <label>
            DHCP helper
            <input name="helper" defaultValue={p.helper} />
          </label>
          <label>
            Channel group
            <input name="channel" type="number" min="0" defaultValue={p.channel} />
          </label>
          <label>
            Permitted source MAC
            <input name="secure" defaultValue={p.secure} />
          </label>
          <label className="toggle">
            <input name="enabled" type="checkbox" defaultChecked={p.enabled} />
            Interface enabled
          </label>
        </div>
        <button className="primary" data-demo-control="interface:apply">
          Apply interface settings
        </button>
        {error && <p role="status">{error}</p>}
      </form>
    </details>
  );
}
