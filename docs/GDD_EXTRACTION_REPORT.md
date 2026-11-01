# GDD extraction

Source: C:/Users/AD/Downloads/NetVRse_V3_2_MASTER_GDD_FRONTEND_BACKEND_COMPLETE.xlsx
Original workbook unchanged. ExcelJS imports every V32 worksheet, retaining exact cell strings, IDs and source rows. Historical tabs are not extracted.

- V32 00 Dashboard: 17 records
- V32 02 Checklist: 18 records
- V32 03 Syllabus: 33 records
- V32 04 Scenes: 76 records
- V32 05 Story: 33 records
- V32 06 Script Text: 1161 records
- V32 07 Dialogue: 414 records
- V32 08 Levels: 13 records
- V32 09 Sessions: 66 records
- V32 11 Tasks: 13 records
- V32 10 Tutorial: 18 records
- V32 13 Answers: 26 records
- V32 12 Topology: 16 records
- V32 14 Tests: 26 records
- V32 15 Hints: 36 records
- V32 16 Scoring: 12 records
- V32 17 Rating Rules: 9 records
- V32 19 Freeplay: 9 records
- V32 20 Inventory: 7 records
- V32 18 UI: 29 records
- V32 21 Controls: 12 records
- V32 22 Comfort: 20 records
- V32 24 Assets: 144 records
- V32 23 Asset Pipeline: 9 records
- V32 28 Architecture: 12 records
- V32 29 Data Schema: 20 records
- V32 30 Events: 18 records
- V32 32 Net Rules: 22 records
- V32 25 IOS Catalog: 86 records
- V32 25 PC Catalog: 9 records
- V32 26 Command Gen: 10 records
- V32 27 Validators: 17 records
- V32 31 Diagrams: 10 records
- V32 33 PacketTr QA: 22 records
- V32 34 Unity QA: 27 records
- V32 35 Performance: 12 records
- V32 37 Code Files: 33 records
- V32 36 Build Plan: 45 records
- V32 38 Story Flags: 16 records
- V32 39 Risks: 16 records
- V32 40 Source Map: 12 records
- V32 41 Doc Guide: 14 records
- V32 42 Coding Prompt: 15 records
- V32 01 Navigation: 43 records

## Precedence
The user explicitly requires a fresh project. The attachment instruction to inspect/reuse old code is superseded. No old implementation or memory was read.

## Known caveats

ExcelJS did not accept the workbook's legal prefixed XML form directly. The importer normalizes the x: namespace spelling in memory and ignores table/formatting metadata during extraction. No source values or the original workbook are rewritten. Runtime story records are validated against the extracted source strings. See VALIDATION.md for final checks.
Port numbers in V32 12 Topology are marked VERIFY by the author. Scenario assumptions and implementation coverage are documented in CONTENT_IMPLEMENTATION.md. Raw answer data is development input, never displayed by the student UI.
