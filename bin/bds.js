#!/usr/bin/env node

/**
 * Blueward Design System (BDS) CLI v2.1.0 [Astryx-Ready]
 * Supports component listing, no-fork swizzle ejection, AI agent rules injection, and MCP server.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn, spawnSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const BDS_ROOT = path.resolve(__dirname, '..');

const args = process.argv.slice(2);
const command = args[0];

console.log('\n🛡️  Blueward Design System (BDS) CLI v2.1.0 [Astryx-Ready]\n');

switch (command) {
  case 'list':
    handleList();
    break;

  case 'swizzle':
    handleSwizzle(args[1]);
    break;

  case 'agent-init':
    handleAgentInit();
    break;

  case 'mcp':
    handleMcp();
    break;

  case 'init':
    handleInit();
    break;

  case 'lint':
    handleLint(args.slice(1));
    break;

  case 'check-drift':
    handleCheckDrift();
    break;

  default:
    printHelp();
    break;
}

function handleList() {
  const compDir = path.resolve(BDS_ROOT, 'src/components');
  if (!fs.existsSync(compDir)) {
    console.error('❌ 컴포넌트 디렉터리를 찾을 수 없습니다.');
    return;
  }

  const items = fs.readdirSync(compDir, { withFileTypes: true });
  const components = items
    .filter((d) => d.isDirectory() && !['docs', 'utils'].includes(d.name))
    .map((d) => d.name)
    .sort();

  console.log(`📦 사용 및 Swizzle 가능한 BDS 컴포넌트 (${components.length}개):`);
  components.forEach((c) => {
    console.log(`  - ${c.padEnd(20)} (npx bds swizzle ${c})`);
  });
  console.log(`\n팁: 컴포넌트를 소유하여 직접 커스텀하려면 'npx bds swizzle <컴포넌트명>'을 실행하세요.`);
}

function handleSwizzle(componentName) {
  if (!componentName) {
    console.error('❌ 컴포넌트 이름을 지정해주세요. 예: npx bds swizzle SplitPane');
    return;
  }

  // Normalize name: user might type "SplitPane" or "BdsSplitPane"
  const cleanName = componentName.startsWith('Bds') ? componentName.slice(3) : componentName;

  const compDir = path.resolve(BDS_ROOT, 'src/components');
  const available = fs.readdirSync(compDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const matched = available.find(
    (name) => name.toLowerCase() === cleanName.toLowerCase() || name.toLowerCase() === componentName.toLowerCase()
  );

  if (!matched) {
    console.error(`❌ '${componentName}' 컴포넌트를 찾을 수 없습니다.`);
    console.log(`사용 가능한 컴포넌트 목록은 'npx bds list' 명령어로 확인하세요.`);
    return;
  }

  const srcPath = path.resolve(compDir, matched);
  const targetDir = path.resolve(process.cwd(), 'src/components/bds', matched);

  if (fs.existsSync(targetDir)) {
    console.warn(`⚠️ 대상 디렉터리가 이미 존재합니다: ${targetDir}`);
    console.log('덮어쓰기를 건너뜁니다.');
    return;
  }

  fs.mkdirSync(targetDir, { recursive: true });
  copyFolderSync(srcPath, targetDir);

  console.log(`✅ [SWIZZLE 성공] '${matched}' 소스 코드가 안전하게 추출되었습니다:`);
  console.log(`   📂 대상 경로: ${path.relative(process.cwd(), targetDir)}`);
  console.log(`   💡 이제 패키지 대신 로컬 컴포넌트에서 자유롭게 수정하고 소유할 수 있습니다.\n`);
}

function handleAgentInit() {
  const cwd = process.cwd();
  console.log(`🤖 AI 에이전트 규칙 주입 중... (Target: ${cwd})`);

  // 1. .cursor/rules/bds.mdc
  const cursorDir = path.resolve(cwd, '.cursor/rules');
  fs.mkdirSync(cursorDir, { recursive: true });
  const cursorRuleSource = path.resolve(BDS_ROOT, '.cursor/rules/bds.mdc');
  if (fs.existsSync(cursorRuleSource)) {
    fs.copyFileSync(cursorRuleSource, path.resolve(cursorDir, 'bds.mdc'));
    console.log('   ✔ .cursor/rules/bds.mdc 생성 완료');
  }

  // 2. .gemini/GEMINI.md
  const geminiDir = path.resolve(cwd, '.gemini');
  fs.mkdirSync(geminiDir, { recursive: true });
  const geminiSource = path.resolve(BDS_ROOT, '.gemini/GEMINI.md');
  if (fs.existsSync(geminiSource)) {
    fs.copyFileSync(geminiSource, path.resolve(geminiDir, 'GEMINI.md'));
    console.log('   ✔ .gemini/GEMINI.md 생성 완료');
  }

  // 3. .claude/CLAUDE.md
  const claudeDir = path.resolve(cwd, '.claude');
  fs.mkdirSync(claudeDir, { recursive: true });
  const claudeSource = path.resolve(BDS_ROOT, '.claude/CLAUDE.md');
  if (fs.existsSync(claudeSource)) {
    fs.copyFileSync(claudeSource, path.resolve(claudeDir, 'CLAUDE.md'));
    console.log('   ✔ .claude/CLAUDE.md 생성 완료');
  }

  // 4. bds-agent.config.json
  const configSource = path.resolve(BDS_ROOT, 'bds-agent.config.json');
  if (fs.existsSync(configSource)) {
    fs.copyFileSync(configSource, path.resolve(cwd, 'bds-agent.config.json'));
    console.log('   ✔ bds-agent.config.json 생성 완료');
  }

  // 5. DESIGN.md (SSOT)
  const designSource = path.resolve(BDS_ROOT, 'DESIGN.md');
  if (fs.existsSync(designSource)) {
    fs.copyFileSync(designSource, path.resolve(cwd, 'DESIGN.md'));
    console.log('   ✔ DESIGN.md 생성 완료');
  }

  console.log('\n🎉 모든 AI 코딩 에이전트(Cursor, Gemini, Claude)에 DESIGN.md 및 BDS 규칙 주입이 완료되었습니다!\n');
}

function handleMcp() {
  const mcpServer = path.resolve(BDS_ROOT, 'mcp/index.js');
  console.log(`🔌 BDS MCP 2.0 서버를 시작합니다... (${mcpServer})`);
  const child = spawn('node', [mcpServer], { stdio: 'inherit' });
  child.on('exit', (code) => {
    process.exit(code || 0);
  });
}

function handleInit() {
  handleAgentInit();
  console.log('💡 BDS Tailwind 프리셋 및 폰트 설정 가이드:');
  console.log('   1. tailwind.config.js에 presets: [require("blueward-it-design-system/preset")] 추가');
  console.log('   2. 최상단에 import "blueward-it-design-system/dist/tokens.css" 추가\n');
}

function handleLint(lintArgs) {
  const lintScript = path.resolve(BDS_ROOT, 'scripts/lint-ui.mjs');
  const res = spawnSync(process.execPath, [lintScript, ...lintArgs], { stdio: 'inherit' });
  process.exit(res.status ?? 1);
}

function handleCheckDrift() {
  const driftScript = path.resolve(BDS_ROOT, 'scripts/check-drift.mjs');
  const res = spawnSync(process.execPath, [driftScript], { stdio: 'inherit' });
  process.exit(res.status ?? 1);
}

function printHelp() {
  console.log(`사용법: npx bds <명령어>

명령어:
  list                 사용 가능한 모든 BDS 컴포넌트 목록을 조회합니다.
  swizzle <name>       컴포넌트 소스 코드를 로컬(src/components/bds/)로 추출(Eject)합니다.
  agent-init           프로젝트에 Cursor, Gemini, Claude용 BDS 규칙을 자동 주입합니다.
  mcp                  BDS MCP 2.0 서버를 표준 입출력(stdio)으로 가동합니다.
  init                 BDS 기본 에이전트 룰과 설정을 프로젝트에 초기화합니다.
  lint [path]          대상 경로의 UI 코드를 BDS 린터로 검증합니다 (--strict-raw 지원).
  check-drift          BDS 토큰·카탈로그·DESIGN.md 정합성(Zero-Drift)을 검증합니다.
`);
}

function copyFolderSync(from, to) {
  fs.mkdirSync(to, { recursive: true });
  fs.readdirSync(from).forEach((element) => {
    const stat = fs.lstatSync(path.join(from, element));
    if (stat.isFile()) {
      fs.copyFileSync(path.join(from, element), path.join(to, element));
    } else if (stat.isDirectory()) {
      copyFolderSync(path.join(from, element), path.join(to, element));
    }
  });
}
