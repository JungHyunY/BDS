#!/usr/bin/env node
/**
 * BDS Mechanical UI Linter (Zero-Dependency)
 * Enforces BDS zeroRawHtml (Bds* components) + Unslop rules on consumer projects.
 * Usage: node scripts/lint-ui.mjs [targetPath] [--strict-raw]
 */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const strictRaw = args.includes('--strict-raw');
const targetArg = args.find((a) => !a.startsWith('--')) || '.';
const targetPath = path.resolve(process.cwd(), targetArg);

const IGNORE_DIRS = new Set(['node_modules', '.git', 'dist', 'dist-portal', 'build', '.next']);
const TARGET_EXTS = new Set(['.tsx', '.jsx', '.html', '.css']);

const RULES = [
  {
    id: 'bds/no-slop-colors',
    severity: 'error',
    pattern: /\b(?:bg|from|via|to|text|border)-(?:purple|fuchsia|pink)-(?:[1-9]00)\b/,
    message: 'Avoid purple/pink AI-slop gradients; use BDS Electric Blue (#0066FF) and Sapphire neutral surfaces.'
  },
  {
    id: 'bds/no-banned-jargon',
    severity: 'error',
    pattern: /\btactical\b/i,
    message: 'Banned jargon detected (Tactical). Use clean enterprise IT terminology.'
  },
  {
    id: 'bds/no-decorative-emoji',
    severity: 'warn',
    pattern: /[✨🚀🔥💥🛸👾]/u,
    message: 'Avoid decorative emojis in UI chrome; use 16px Lucide icons.'
  },
  {
    id: 'bds/no-arbitrary-spacing',
    severity: 'warn',
    pattern: /\b(?:p|px|py|pt|pb|pl|pr|m|mx|my|mt|mb|gap)-\[(?!0px|1px|2px|4px|8px|12px|16px|20px|24px|32px)\d+px\]/,
    message: 'Arbitrary pixel spacing breaks the 4/8/16/24px BDS grid rhythm.'
  }
];

const RAW_HTML_MAP = [
  { tag: /<button[\s>]/i, replace: 'BdsButton' },
  { tag: /<table[\s>]/i, replace: 'BdsDataTable | BdsCrudTable | BdsTelemetryTable' },
  { tag: /<input[\s>]/i, replace: 'BdsInput | BdsValueHelp | BdsCheckbox' },
  { tag: /<select[\s>]/i, replace: 'BdsSelect | BdsDropdownMenu' },
  { tag: /<dialog[\s>]/i, replace: 'BdsModal | BdsSlideOverDrawer' }
];

function collectFiles(entry) {
  const st = fs.statSync(entry);
  if (st.isFile()) return TARGET_EXTS.has(path.extname(entry)) ? [entry] : [];
  const results = [];
  for (const name of fs.readdirSync(entry)) {
    if (IGNORE_DIRS.has(name)) continue;
    const full = path.join(entry, name);
    const childStat = fs.statSync(full);
    if (childStat.isDirectory()) results.push(...collectFiles(full));
    else if (TARGET_EXTS.has(path.extname(full))) results.push(full);
  }
  return results;
}

if (!fs.existsSync(targetPath)) {
  console.error(`❌ Target path not found: ${targetPath}`);
  process.exit(1);
}

const files = collectFiles(targetPath);
let errorCount = 0;
let warnCount = 0;

for (const file of files) {
  const ext = path.extname(file);
  const isJsx = ext === '.jsx' || ext === '.tsx';
  const lines = fs.readFileSync(file, 'utf-8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    if (line.includes('bds-lint-disable')) return;
    const rel = path.relative(process.cwd(), file);

    for (const rule of RULES) {
      if (rule.pattern.test(line)) {
        const tag = rule.severity === 'error' ? 'ERROR' : 'WARN ';
        console.log(`${tag} ${rel}:${idx + 1} [${rule.id}] ${rule.message}`);
        if (rule.severity === 'error') errorCount++;
        else warnCount++;
      }
    }

    if (isJsx && strictRaw) {
      for (const { tag, replace } of RAW_HTML_MAP) {
        if (tag.test(line)) {
          console.log(`ERROR ${rel}:${idx + 1} [bds/no-raw-html] Use ${replace} instead of raw HTML.`);
          errorCount++;
        }
      }
    }
  });
}

if (errorCount > 0) {
  console.error(`\n❌ BDS UI Lint FAILED: ${errorCount} error(s), ${warnCount} warning(s) across ${files.length} file(s).`);
  process.exit(1);
}

console.log(`✅ BDS UI Lint PASSED: 0 errors, ${warnCount} warning(s) across ${files.length} file(s).`);
