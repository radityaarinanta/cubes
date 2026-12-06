# Graph Report - cubes  (2026-12-06)

## Corpus Check
- 67 files · ~21,319 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 361 nodes · 823 edges · 16 communities (12 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff96e8dc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- sections.ts
- compilerOptions
- compilerOptions
- CfopStagePage.tsx
- beginner.test.ts
- .oxlintrc.json
- cube.ts
- React + TypeScript + Vite
- tsconfig.json
- CLAUDE.md
- .claude/CLAUDE.md
- vercel.json
- useI18n
- cube.ts
- TimerPage.tsx

## God Nodes (most connected - your core abstractions)
1. `useI18n()` - 27 edges
2. `TimerPage()` - 20 edges
3. `applyAlg()` - 19 edges
4. `compilerOptions` - 18 edges
5. `caseState()` - 16 edges
6. `solvedCube()` - 15 edges
7. `react` - 15 edges
8. `compilerOptions` - 15 edges
9. `react-router-dom` - 14 edges
10. `accentOf()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `entries` --calls--> `caseState()`  [EXTRACTED]
  scripts/gen-f2l.ts → src/lib/cube.ts
- `search()` --calls--> `caseState()`  [EXTRACTED]
  scripts/gen-f2l.ts → src/lib/cube.ts
- `score()` --calls--> `parseAlg()`  [EXTRACTED]
  scripts/gen-f2l.ts → src/lib/cube.ts
- `search()` --calls--> `f2lCaseKey()`  [EXTRACTED]
  scripts/gen-f2l.ts → src/lib/f2l.ts
- `simplify()` --calls--> `parseAlg()`  [EXTRACTED]
  scripts/gen-f2l.ts → src/lib/cube.ts

## Import Cycles
- None detected.

## Communities (16 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (39): dependencies, cubing@^0.66.1, @fontsource-variable/nunito@^5.3.0, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.7, devDependencies, oxlint@^1.94.0 (+31 more)

### Community 1 - "sections.ts"
Cohesion: 0.09
Nodes (39): react, react-router-dom, App(), Layout(), stripe, Logo(), stickers, PageHeader() (+31 more)

### Community 2 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 3 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 4 - "CfopStagePage.tsx"
Cohesion: 0.17
Nodes (11): CrossCase, crossCases, CrossGroup, crossGroups, oll, OllGroup, ollGroups, raw (+3 more)

### Community 5 - "beginner.test.ts"
Cohesion: 0.30
Nodes (10): bottomDone(), crossDone(), home(), inPlace(), SOLVED, solvedWhere(), twoLayersDone(), yellowCornersUp() (+2 more)

### Community 6 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 7 - "cube.ts"
Cohesion: 0.12
Nodes (27): add(), COS30, FACES, IsoDiagram(), project(), toPoints(), center(), LastLayerDiagram() (+19 more)

### Community 8 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "useI18n"
Cohesion: 0.15
Nodes (20): AlgCard(), AlgModal(), AlgSetView(), CaseDiagram(), Player3D(), BeginnerCase, beginnerContent, BeginnerStepContent (+12 more)

### Community 14 - "cube.ts"
Cohesion: 0.05
Nodes (59): vitest, AUFS, best, BLOCKS, entries, lines, score(), search() (+51 more)

### Community 15 - "TimerPage.tsx"
Cohesion: 0.16
Nodes (19): getWorker(), newScramble(), Reply, waiting, averageOf(), best(), effective(), formatSolve() (+11 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `cube.ts` to `package.json`, `TimerPage.tsx`, `beginner.test.ts`, `cube.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06201550387596899 - nodes in this community are weakly interconnected._
- **Why does `react` connect `sections.ts` to `package.json`, `TimerPage.tsx`, `useI18n`, `cube.ts`?**
  _High betweenness centrality (0.082) - this node is a cross-community bridge._
- **Should `sections.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08711433756805807 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `sections.ts` to `package.json`, `CfopStagePage.tsx`, `useI18n`?**
  _High betweenness centrality (0.046) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._