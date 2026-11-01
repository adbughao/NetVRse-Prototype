import ExcelJS from 'exceljs';
import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const JSZip = createRequire(require.resolve('exceljs'))('jszip');
const source =
  process.argv[2] || 'C:/Users/AD/Downloads/NetVRse_V3_2_MASTER_GDD_FRONTEND_BACKEND_COMPLETE.xlsx';
const zip = await JSZip.loadAsync(await fs.readFile(source));
// The source uses legal x: prefixes which ExcelJS does not recognize. Normalize only
// namespace spelling in memory. Never rewrite the user's workbook or its values.
for (const name of Object.keys(zip.files).filter((n) => n.endsWith('.xml'))) {
  let xml = await zip.file(name).async('string');
  xml = xml.replace(/<(\/?)x:/g, '<$1').replace(/xmlns:x=/g, 'xmlns=');
  zip.file(name, xml);
}
const book = new ExcelJS.Workbook();
await book.xlsx.load(await zip.generateAsync({ type: 'nodebuffer' }), {
  ignoreNodes: ['tableParts', 'conditionalFormatting', 'extLst'],
});
const sheets = {};
const summary = [];
const value = (c) => {
  const v = c.value;
  if (v == null) return '';
  if (typeof v === 'object') {
    if (v.richText) return v.richText.map((t) => t.text).join('');
    return v.result ?? v.text ?? JSON.stringify(v);
  }
  return v;
};
for (const sheet of book.worksheets.filter((s) => s.name.startsWith('V32'))) {
  const headers = sheet.getRow(5).values.slice(1).map(String);
  const records = [];
  sheet.eachRow((r, n) => {
    if (n <= 5) return;
    const row = { _row: n };
    headers.forEach((h, i) => {
      row[h] = value(r.getCell(i + 1));
    });
    if (headers.some((h) => row[h] !== '')) records.push(row);
  });
  sheets[sheet.name] = records;
  summary.push(`${sheet.name}: ${records.length} records`);
}
await fs.mkdir('src/content', { recursive: true });
await fs.mkdir('docs', { recursive: true });
await fs.writeFile('src/content/gdd.json', JSON.stringify(sheets, null, 2));
const runtime = {
  levels: sheets['V32 08 Levels'].map((r) => ({
    id: r.Level,
    title: r['New canonical title'],
    stage: r.Stage,
    concepts: r.Concepts,
    objective: r['Teaching and player behavior'],
    contract: r['Completion contract'],
  })),
  scenes: sheets['V32 04 Scenes'].map((r) => ({
    id: r['Scene ID'],
    chapter: r.Chapter,
    title: r['Scene heading'],
  })),
  dialogue: sheets['V32 07 Dialogue'].map((r) => ({
    id: r['Dialogue ID'],
    scene: r['Scene ID'],
    level: r['Level/Part'],
    speaker: r['Speaking character'],
    emotion: r.Emotion,
    text: r['Original spoken line / inline dialogue'],
    line: r['MD source line'],
  })),
  script: sheets['V32 06 Script Text'].map((r) => ({
    scene: r['Scene ID'],
    kind: r['Text kind'],
    text: r['COMPLETE source text / verbatim script paragraph'],
    line: r['MD source line'],
  })),
  hints: sheets['V32 15 Hints'].map((r) => ({
    level: r.Level,
    rung: r.Rung,
    text: r['Scripted feedback text'],
  })),
  tutorial: sheets['V32 10 Tutorial'].map((r) => ({
    id: r['Step ID'],
    action: r['Exact tutorial action'],
    instruction: r['SIGNAL teaching / expected user input'],
  })),
};
await fs.writeFile('src/content/story.json', JSON.stringify(runtime, null, 2));
await fs.writeFile(
  'docs/GDD_EXTRACTION_REPORT.md',
  `# GDD extraction\n\nSource: ${source}\nOriginal workbook unchanged. ExcelJS imports every V32 worksheet, retaining exact cell strings, IDs and source rows. Historical tabs are not extracted.\n\n${summary.map((s) => '- ' + s).join('\n')}\n\n## Precedence\nThe user explicitly requires a fresh project. The attachment instruction to inspect/reuse old code is superseded. No old implementation or memory was read.\n\n## Known caveats\nPort numbers in V32 12 Topology are marked VERIFY by the author. Scenario assumptions and implementation coverage are documented in CONTENT_IMPLEMENTATION.md. Raw answer data is development input, never displayed by the student UI.\n`,
);
console.log(summary.join('\n'));
