import { Fragment, type ReactNode } from 'react';
const terms =
  /(\*\*[^*]+\*\*|`[^`]+`|copy running-config startup-config|configure terminal|enable secret|show (?:ip interface brief|ip dhcp pool|ip route|ipv6 route|mac address-table|interfaces|running-config|startup-config)|hostname [A-Z][\w-]*|hostname|ip(?:v6)? route [0-9a-f:.]+(?:\/\d+)? [0-9a-f:.]+(?: [0-9a-f:.]+)?|ip(?:v6)? route|\b(?:\d{1,3}\.){3}\d{1,3}\b|\b(?:PC|SW|R|S|A|B|C|LAPTOP)[\w-]*\d[\w-]*\b|\b(?:Definition|Meaning|Why|Verify|Execute|Copy|Next|Previous|DHCP|DNS|IPv4|IPv6|MAC|VLAN|ICMP|TCP|UDP|Ethernet|SSID|SSH|HTTP|ARP|CLI|STP|HSRP|SLAAC)\b)/g;
export function emphasize(text: string): ReactNode {
  return text.split(terms).map((part, i) => {
    if (!part) return null;
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (/^(?:copy running|configure terminal|enable secret|show |hostname |ip(?:v6)? route )/.test(part))
      return <code key={i}>{part}</code>;
    return i % 2 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>;
  });
}
export function LearningText({ text }: { text: string }) {
  return (
    <div className="learning-text">
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((block, i) => {
          const lines = block.split('\n'),
            title = lines[0].startsWith('SIGNAL — ') ? lines.shift()!.slice(9) : '';
          return (
            <section className={title ? 'memory-card' : 'lesson-paragraph'} key={i}>
              {title && (
                <h4>
                  <span aria-hidden="true">✦</span> {title}
                </h4>
              )}
              {lines.map((line, j) => {
                const match = line.match(
                  /^(Definition|Meaning|Why we do it|Why|Verify|Expected result|Check):\s*(.*)/,
                );
                if (match)
                  return (
                    <div
                      key={j}
                      className={`memory-note note-${match[1].startsWith('Why') ? 'why' : match[1] === 'Definition' ? 'definition' : /Verify|Check|Expected/.test(match[1]) ? 'verify' : 'meaning'}`}
                    >
                      <b className="note-label">{match[1]}:</b>
                      <p>{emphasize(match[2])}</p>
                    </div>
                  );
                return <p key={j}>{emphasize(line)}</p>;
              })}
            </section>
          );
        })}
    </div>
  );
}
export function ActionSteps({ text }: { text: string }) {
  const steps = text
    .split(/\n|(?<=\.)\s+(?=[A-Z])/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (
    <div className="action-recipe">
      <b>DO THIS NOW · follow in order</b>
      <ol>
        {steps.map((step, i) => (
          <li key={i}>{emphasize(step)}</li>
        ))}
      </ol>
    </div>
  );
}
export function ResultNotes({ text, status = false }: { text: string; status?: boolean }) {
  return (
    <div className="result-callout" role={status ? 'status' : undefined}>
      <b>Actual result</b>
      <ul>
        {text
          .split('\n')
          .filter(Boolean)
          .map((line, i) => (
            <li key={i}>{emphasize(line)}</li>
          ))}
      </ul>
    </div>
  );
}
