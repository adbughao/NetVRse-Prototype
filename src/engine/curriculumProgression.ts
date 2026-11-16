import { earlierTopics, introductionTopics, meanings, operationTopics } from './lessonMeaning';
import { solutionGuide } from './solutionGuide';

const packetFocus: Record<string, string> = {
  L01: 'PDU, ICMP, IP packet and local Ethernet frame',
  L02: 'MAC learning and switch forwarding',
  L03: 'Router re-encapsulation and next-hop forwarding',
  L04: 'IPv6 / ICMPv6 versus IPv4 / ICMP',
  L05: 'ICMP path evidence versus TCP, UDP, DNS and HTTP',
  L06: 'Packet evidence for hypothesis-driven troubleshooting',
  L07: '802.1Q VLAN tags on trunk frames',
  L08: 'Usable path versus redundant topology',
  L09: 'Admission/security before an endpoint has a packet path',
  L10: 'Multiple routed hops and unchanged end-to-end IP',
  L11: 'IP journey separated from DHCP and DNS evidence',
  L12: 'Find the first failed hop, repair, and replay',
};

/** A transparent, source-derived answer to "what is new here and what is review?" */
export function curriculumProgression(level: string) {
  const steps =
    level === 'L00'
      ? ['Advance tutorial dialogue', 'Use the movement controller', 'Inspect PC-01 and its Ethernet socket']
      : ['Inspect the work order and start the practical demonstration', ...solutionGuide(level).map((step) => step.action)];
  const used = new Set(steps.flatMap((step) => operationTopics(step, level)));
  const introduced = introductionTopics(level);
  const prerequisiteReview = [...used].filter((id) => meanings[id] && meanings[id].level < level);
  const notRepeated = earlierTopics(level).filter((id) => !used.has(id));
  const firstNewStep = steps.find((step) => operationTopics(step, level).some((id) => introduced.includes(id)));
  return {
    demoFirst: level !== 'L00',
    openingSteps: steps.slice(0, 3),
    firstNewStep: firstNewStep || steps[0] || 'Orientation interaction',
    introduced,
    prerequisiteReview,
    notRepeated,
    packetSimulator: level !== 'L00',
    packetFocus: packetFocus[level] || 'Orientation prepares the student to use the packet simulator in L01.',
  };
}
