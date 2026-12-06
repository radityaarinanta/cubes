# Graph Report - cubes  (2026-12-06)

## Corpus Check
- 66 files · ~21,045 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 359 nodes · 818 edges · 15 communities (11 shown, 4 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc499836`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- sections.ts
- compilerOptions
- compilerOptions
- gen-f2l.ts
- .oxlintrc.json
- cube.ts
- React + TypeScript + Vite
- tsconfig.json
- CLAUDE.md
- .claude/CLAUDE.md
- vercel.json
- useI18n
- beginner.test.ts
- TimerPage.tsx

## God Nodes (most connected - your core abstractions)
1. `useI18n()` - 27 edges
2. `TimerPage()` - 19 edges
3. `applyAlg()` - 19 edges
4. `compilerOptions` - 18 edges
5. `caseState()` - 16 edges
6. `solvedCube()` - 15 edges
7. `compilerOptions` - 15 edges
8. `react` - 14 edges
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

## Communities (15 total, 4 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.07
Nodes (38): dependencies, cubing@^0.66.1, @fontsource-variable/nunito@^5.3.0, react@^19.3.1, react-dom@^19.3.1, react-router-dom@^7.18.7, devDependencies, oxlint@^1.94.0 (+30 more)

### Community 1 - "sections.ts"
Cohesion: 0.08
Nodes (36): react, react-router-dom, App(), Layout(), stripe, Logo(), stickers, PageHeader() (+28 more)

### Community 2 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowArbitraryExtensions, allowImportingTsExtensions, erasableSyntaxOnly, jsx, lib, module, moduleDetection (+11 more)

### Community 3 - "compilerOptions"
Cohesion: 0.12
Nodes (16): compilerOptions, allowImportingTsExtensions, erasableSyntaxOnly, lib, module, moduleDetection, noEmit, noFallthroughCasesInSwitch (+8 more)

### Community 5 - "gen-f2l.ts"
Cohesion: 0.10
Nodes (24): AUFS, best, BLOCKS, entries, lines, score(), search(), simplify() (+16 more)

### Community 6 - ".oxlintrc.json"
Cohesion: 0.33
Nodes (5): plugins, rules, react/only-export-components, react/rules-of-hooks, $schema

### Community 7 - "cube.ts"
Cohesion: 0.09
Nodes (29): add(), COS30, FACES, IsoDiagram(), project(), toPoints(), center(), LastLayerDiagram() (+21 more)

### Community 8 - "React + TypeScript + Vite"
Cohesion: 0.50
Nodes (3): Expanding the Oxlint configuration, React Compiler, React + TypeScript + Vite

### Community 13 - "useI18n"
Cohesion: 0.10
Nodes (33): AlgCard(), AlgModal(), AlgSetView(), CaseDiagram(), Player3D(), BeginnerCase, beginnerContent, BeginnerStepContent (+25 more)

### Community 14 - "beginner.test.ts"
Cohesion: 0.07
Nodes (45): cubing, vitest, bottomDone(), crossDone(), home(), inPlace(), run(), SOLVED (+37 more)

### Community 15 - "TimerPage.tsx"
Cohesion: 0.17
Nodes (18): getWorker(), newScramble(), Reply, waiting, averageOf(), best(), effective(), formatSolve() (+10 more)

## Knowledge Gaps
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `vitest` connect `beginner.test.ts` to `package.json`, `TimerPage.tsx`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `react` connect `sections.ts` to `package.json`, `TimerPage.tsx`, `useI18n`, `cube.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._
- **Should `sections.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08484848484848485 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `sections.ts` to `package.json`, `useI18n`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._