export function explainAction(label: string) {
  const text = label.toLowerCase();
  if (text.startsWith('copy ') && text.includes(' terminal'))
    return 'Copy places this command in the console input without executing it. Check the generated syntax and the current prompt; the next Execute step will apply it.';
  if (text.includes('inspect'))
    return 'Inspect the selected object first. Reading its identity, interfaces and current status is a diagnostic action; it does not configure the network.';
  if (text.includes('open the console') || text.includes('console'))
    return 'The console is the text interface for sending approved simulated IOS commands. The prompt tells you which configuration area accepts the next command.';
  if (text.includes('enable secret'))
    return 'An enable secret protects administrative access. Set it in global configuration mode, then save the configuration. The simulator does not create a real operating-system account.';
  if (text.includes('configure terminal'))
    return 'configure terminal enters global configuration from privileged EXEC (#). Changes affect the simulated device, not your real computer.';
  if (text.includes('enable'))
    return 'enable changes user EXEC (>) to privileged EXEC (#). The changed prompt is evidence that IOS accepted the command.';
  if (text.includes('hostname'))
    return 'A hostname is the device’s readable name. On a switch/router, set it in global configuration mode; on a PC, hostname reads its identity.';
  if (text.includes('no shutdown'))
    return 'no shutdown administratively enables this interface. A working link still needs both cable ends connected and compatible settings.';
  if (text.includes('copy') || text.includes('save'))
    return 'Copy running-config to startup-config to retain the current device configuration. Saving the game checkpoint is a separate operation.';
  if (text.includes('attach end'))
    return 'An Ethernet link needs two independently attached RJ45 connectors. Only a free compatible physical socket accepts the plug; link lights read the actual graph.';
  if (text.includes('generator'))
    return 'The Command Generator assembles approved syntax from the demonstrated values. Copy prepares the console input; Execute performs the command and changes actual state.';
  if (text.includes('ipv6'))
    return 'IPv6 uses a 128-bit address and prefix length. Remote prefixes need an adjacent next hop and a route for the reply. Neighbor Discovery differs from IPv4 ARP.';
  if (text.includes('route'))
    return 'A route identifies a destination network and the next router to use. Forward and return routes are both required for an echo request and its reply.';
  if (text.includes('vlan') || text.includes('interface'))
    return 'The selected interface carries its own address, enablement and VLAN policy. Access ports belong to one VLAN; trunks carry the permitted tagged VLANs.';
  if (text.includes('dhcp') || text.includes('lease') || text.includes('pool'))
    return 'DHCP allocates a unique unused address with the configured gateway and DNS settings. Reserved addresses must be excluded; a remote client also needs a reachable relay.';
  if (text.includes('dns') || text.includes('records') || text.includes('resolve'))
    return 'DNS turns a readable hostname into an IP address. Name lookup, IP reachability and the HTTP service are tested separately, so one success cannot hide another failure.';
  if (text.includes('subnet') || text.includes('vlsm'))
    return 'Choose aligned non-overlapping subnet blocks large enough for the required hosts. A subnet mask separates the network bits from host bits.';
  if (text.includes('ping') || text.includes('trace'))
    return 'A ping sends an echo request and requires a reply. Tracert shows the simulated path; both tests use the current cables, interfaces, VLANs and routes.';
  if (text.includes('wireless'))
    return 'The client must use the authorized SSID and matching security key. This prototype models association and reachability, not radio propagation.';
  if (text.includes('record'))
    return 'Record the observed symptom, a hypothesis, the test, the repair and the verified result. Evidence should describe actual actions, not an assumed success.';
  return 'Perform this operation in the actual game interface, then inspect the recorded result. Continue only when you understand what changed; you can go backward without duplicating actions.';
}
