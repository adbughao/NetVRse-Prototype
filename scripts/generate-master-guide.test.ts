import { mkdirSync, writeFileSync } from 'node:fs';
import { test } from 'vitest';
import story from '../src/content/story.json';
import { checks } from '../src/engine/gameplay';
import { makeScenario } from '../src/engine/scenarios';
import { exactSolution, solutionGuide } from '../src/engine/solutionGuide';
import { teachingLines } from '../src/engine/teachingConversation';
import { curriculumProgression } from '../src/engine/curriculumProgression';

type GuideLine = { speaker: string; text: string; action: string; result: string; target?: string };
const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

test('generates the standalone professor master guide from playable sources', () => {
  const levels = story.levels.map((level) => {
    const broken = makeScenario(level.id);
    return {
      ...level,
      checks: checks(level.id, makeScenario(level.id, true), [], '').map((check) => check.label),
      config:
        level.id === 'L00'
          ? []
          : solutionGuide(level.id).map(({ device, action, why, expected }) => ({ device, action, why, expected })),
      script:
        level.id === 'L00'
          ? ([] as GuideLine[])
          : teachingLines(level.id).map(({ speaker, text, action, result, target }) => ({
              speaker,
              text,
              action,
              result,
              target,
            })),
      answer: exactSolution(level.id, broken),
      progression: curriculumProgression(level.id),
    };
  });
  const data = JSON.stringify(levels).replace(/</g, '\\u003c');
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>NetVRse Professor Master Level Guide</title><style>
*{box-sizing:border-box}body{margin:0;background:#0a1f2d;color:#eaf6ff;font:16px/1.55 system-ui,Segoe UI,sans-serif}.page{max-width:1180px;margin:auto;padding:24px}.intro{background:#12364d;border:1px solid #5a94bb;border-left:7px solid #56c5f5;border-radius:9px;padding:18px}.intro h1{margin:4px 0}.intro p{margin:7px 0}.tag{font-size:11px;font-weight:900;letter-spacing:1px;color:#9ce5ff}.tabs{display:flex;flex-wrap:wrap;gap:7px;margin:18px 0}.tabs button{background:#163f59;color:#eefaff;border:1px solid #6faed2;font-weight:800;padding:8px 12px;border-radius:5px;cursor:pointer}.tabs button.active{background:#64c8f5;color:#06273b}.title{background:#172e43;border:1px solid #527b9b;border-radius:8px;padding:16px}.title h2{margin:3px 0}.subtabs{display:flex;flex-wrap:wrap;gap:7px;margin:16px 0}.subtabs button{padding:8px 12px;color:#fff;background:#273f52;border:1px solid #7394ae;border-radius:5px;font-weight:800;cursor:pointer}.subtabs button.active{background:#fff;color:#163246}.card{border-radius:9px;padding:16px;margin:13px 0}.flow{background:#e6f5ff;color:#12354b;border:1px solid #4c9ccc}.checks{background:#e1f8e9;color:#17472e;border:1px solid #43a76e}.config{background:#fbf4e2;color:#4c3910;border:1px solid #b88c2f}.answer{background:#f0eaff;color:#33224b;border:1px solid #805cb1}.answer pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#fffaff;border:1px solid #b493d2;border-left:6px solid #805cb1;padding:14px}.step{background:#f5fbff;color:#12364f;border:1px solid #6391ad;border-radius:9px;margin:13px 0;overflow:hidden}.step header{background:#133e59;color:#fff;padding:10px 13px;display:flex;gap:12px;flex-wrap:wrap}.step .say{padding:12px;background:#e3f4ff;border-bottom:1px solid #9ecbe1}.step .action{margin:12px;background:#fff3d5;border:1px solid #b78a2e;border-left:6px solid #b78a2e;padding:11px}.step .result{margin:12px;background:#e2f5e9;border:1px solid #39805b;border-left:6px solid #328259;padding:11px}.step pre{white-space:pre-wrap;font:14px/1.5 ui-monospace,Consolas,monospace}.hint{color:#bfd9e9}ol li,ul li{margin:7px 0}@media print{body{background:white;color:#111}.page{max-width:none}.tabs,.subtabs{display:none}.intro,.title,.card,.step{break-inside:avoid;color:#111!important;background:#fff!important;border-color:#555}.step header{color:#111!important;background:#eee}.page{padding:0}}
</style></head><body><main class="page"><section class="intro"><div class="tag">LIVE AUTHORING REFERENCE · PROFESSOR MASTER KEY</div><h1>NetVRse: Complete Level Flow, Script &amp; Answers</h1><p>Generated from the same playable scenario, teaching dialogue and validators used by the game. <b>Blue = explanation</b> · <b>amber = exact student action</b> · <b>green = simulator proof</b> · <b>violet = direct-answer master key.</b></p></section><nav class="tabs" id="tabs"></nav><section id="content"></section></main><script>const levels=${data};let selected=0,section='flow';const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));const lines=s=>esc(s).replace(/\\n/g,'<br>');function render(){const l=levels[selected];document.querySelector('#tabs').innerHTML=levels.map((x,i)=>'<button class="'+(i===selected?'active':'')+'" onclick="selected='+i+';render()">'+x.id+'</button>').join('');let body='';if(section==='flow')body='<section class="card flow"><div class="tag">SHORT BACKEND FLOW · ONE REAL PATH</div><ol><li><b>Scenario fixture</b> loads the broken network.</li><li><b>Guided script</b> shows explanation then one real student action.</li><li><b>Action validator</b> reads live cables, windows, console, configuration or diagnostics.</li><li><b>Teaching result</b> unlocks only when the action validates.</li><li><b>DIY reset</b> reloads a fresh broken fixture and scores work separately.</li><li><b>Mission checks</b> validate actual configuration and network behaviour.</li></ol></section><section class="card checks"><div class="tag">FINAL LIVE VALIDATORS</div><h3>What must pass</h3><ul>'+l.checks.map(x=>'<li>✓ '+esc(x)+'</li>').join('')+'</ul></section><section class="card config"><div class="tag">AUTHORED CONFIGURATION PATH</div><h3>Every configuration action</h3>'+(l.config.length?'<ol>'+l.config.map(x=>'<li><b>'+esc(x.device)+'</b><div class="action"><b>DO THIS NOW</b><br>'+lines(x.action)+'</div><p><b>Why:</b> '+esc(x.why)+'</p><div class="result"><b>EXPECTED / VALIDATED RESULT</b><br>'+esc(x.expected)+'</div></li>').join('')+'</ol>':'<p>Orientation is interaction-led. Its exact checklist is in the DIY Master Key tab.</p>')+'</section>';else if(section==='script')body=l.script.length?'<p class="hint">Read each card in order. The next one is locked until its green result is true in the live simulator.</p>'+l.script.map((x,i)=>'<article class="step"><header><span>STEP '+(i+1)+' OF '+l.script.length+'</span><b>'+esc(x.speaker)+'</b>'+(x.target?'<span>Target · '+esc(x.target)+'</span>':'')+'</header><div class="say"><b>CHARACTER / SIGNAL SAYS</b><br>'+lines(x.text)+'</div><div class="action"><b>DO THIS NOW · STUDENT ACTION</b><br>'+lines(x.action)+'</div><div class="result"><b>ACTUAL RESULT NEEDED TO CONTINUE</b><br>'+lines(x.result)+'</div></article>').join(''):'<section class="card flow"><h3>Orientation guided sequence</h3><p>Orientation uses authored story dialogue plus real onboarding interactions. Use the exact professor checklist in the Master Key tab.</p></section>';else body='<section class="card answer"><div class="tag">DIRECT ANSWER · PROFESSOR REFERENCE</div><h3>Exact solution and verification</h3><p>This is the scenario-specific Direct Answer. It gives values but never completes the task for the student.</p><pre>'+esc(l.answer)+'</pre></section>';document.querySelector('#content').innerHTML='<section class="title"><div class="tag">'+esc(l.stage)+'</div><h2>'+esc(l.id)+' · '+esc(l.title)+'</h2><p><b>Student outcome:</b> '+esc(l.objective)+'</p><p><b>Real completion rule:</b> '+esc(l.contract)+'</p></section><nav class="subtabs">'+[['flow','1 · Flow & logic'],['script','2 · Guided script ('+l.script.length+')'],['answer','3 · DIY master key']].map(x=>'<button class="'+(section===x[0]?'active':'')+'" onclick="section=\''+x[0]+'\';render()">'+x[1]+'</button>').join('')+'</nav>'+body}render();</script></body></html>`;
  mkdirSync('docs', { recursive: true });
  writeFileSync('docs/NETVRSE_MASTER_LEVEL_GUIDE.html', html);
});
