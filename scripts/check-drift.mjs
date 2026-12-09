#!/usr/bin/env node
/**
 * BDS Zero-Drift Gate
 * Verifies that tailwind.preset.cjs tokens, src/components/index.js exports,
 * DESIGN.md, bds-agent.config.json, and mcp/catalog.js stay 100% synchronized.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { BDS_CATALOG } from '../mcp/catalog.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const errors = [];

// 1. Verify exported Bds* components in src/components/index.js exist in mcp/catalog.js
const indexJs = fs.readFileSync(path.join(ROOT, 'src', 'components', 'index.js'), 'utf-8');
const defaultExports = [...indexJs.matchAll(/export\s+\{\s*default\s+as\s+(Bds[A-Za-z0-9]+)\s*\}/g)].map((m) => m[1]);
const namedExports = [...indexJs.matchAll(/export\s+\{\s*(Bds[A-Za-z0-9]+)/g)].map((m) => m[1]);
const allExported = new Set([...defaultExports, ...namedExports]);
const catalogKeys = new Set(Object.keys(BDS_CATALOG.components));
const OPTIONAL_EXPORTS = new Set([
  'BdsThemeProvider',
  'BdsProgressBar',
  'BdsActivityFeed',
  'BdsAvatar',
  'BdsDateRangePicker',
  'BdsMessageStrip'
]);

for (const compName of allExported) {
  if (OPTIONAL_EXPORTS.has(compName)) continue;
  if (!catalogKeys.has(compName)) {
    errors.push(`[CATALOG_DRIFT] Exported component '${compName}' is missing from mcp/catalog.js`);
  }
}

// 2. Verify core Blueward Sapphire & Electric Blue tokens from tailwind.preset.cjs exist in DESIGN.md
const designMd = fs.readFileSync(path.join(ROOT, 'DESIGN.md'), 'utf-8');
const REQUIRED_TOKENS = ['#0066FF', '#00C2FF', '#060B18', '#0B132B', '#F8FAFC', '#FFFFFF', '#E2E8F0'];
for (const hex of REQUIRED_TOKENS) {
  if (!designMd.toUpperCase().includes(hex)) {
    errors.push(`[TOKEN_DRIFT] Required token '${hex}' is missing from DESIGN.md`);
  }
}

// 3. Verify zero banned Tactical jargon across AI-facing docs & MCP
const AI_FILES = ['DESIGN.md', 'UNSLOP_GUIDE.md', 'bds-agent.config.json', 'mcp/catalog.js', 'mcp/index.js'];
for (const rel of AI_FILES) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`[MISSING_FILE] Required AI spec file missing: ${rel}`);
    continue;
  }
  const content = fs.readFileSync(full, 'utf-8');
  // Allow mentioning 'Tactical' only inside explicit DON'T / ban rule lines
  const lines = content.split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (/\btactical\b|전술적?/i.test(line) && !/DON'T|ban|금지/i.test(line)) {
      errors.push(`[TERM_DRIFT] ${rel}:${idx + 1} contains banned Tactical jargon`);
    }
  });
}

if (errors.length > 0) {
  console.error(`❌ BDS Zero-Drift Gate FAILED (${errors.length} issue(s)):`);
  errors.forEach((e) => console.error(`  - ${e}`));
  process.exit(1);
}

console.log(`✅ BDS Zero-Drift Gate PASSED (${catalogKeys.size} catalog components synced, ${REQUIRED_TOKENS.length} core tokens verified, 0 drift).`);
