import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const root = process.cwd();
const errors = [];

// 1. Validate .pages.yml YAML & component references
const pagesYmlPath = path.join(root, '.pages.yml');
const pagesConfig = yaml.load(fs.readFileSync(pagesYmlPath, 'utf8'));

if (!pagesConfig || typeof pagesConfig !== 'object') {
  errors.push('.pages.yml failed to parse as an object');
}

const definedComponents = new Set(Object.keys(pagesConfig.components || {}));
const definedMedia = new Set((pagesConfig.media || []).map((m) => m.name));

function walkFields(fields, ctx) {
  if (!Array.isArray(fields)) return;
  for (const field of fields) {
    if (!field.name) errors.push(`Missing field name in ${ctx}`);
    if (field.component && !definedComponents.has(field.component)) {
      errors.push(`Undefined component "${field.component}" in ${ctx}.${field.name}`);
    }
    if (field.options?.media && !definedMedia.has(field.options.media)) {
      errors.push(`Undefined media "${field.options.media}" in ${ctx}.${field.name}`);
    }
    if (field.fields) walkFields(field.fields, `${ctx}.${field.name}`);
    if (field.blocks) {
      for (const block of field.blocks) {
        if (!block.name) errors.push(`Missing block name in ${ctx}.${field.name}`);
        walkFields(block.fields, `${ctx}.${field.name}[${block.name}]`);
      }
    }
  }
}

for (const [compName, comp] of Object.entries(pagesConfig.components || {})) {
  walkFields(comp.fields, `components.${compName}`);
}

for (const entry of pagesConfig.content || []) {
  walkFields(entry.fields, `content.${entry.name}`);
  const target = path.join(root, entry.path);
  if (!fs.existsSync(target)) {
    errors.push(`Content path does not exist: ${entry.path}`);
  }
}

// 2. Validate every .mdx file frontmatter & referenced /media/ paths
function collectMdx(dir) {
  const results = [];
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) results.push(...collectMdx(full));
    else if (item.name.endsWith('.mdx')) results.push(full);
  }
  return results;
}

const mdxFiles = collectMdx(path.join(root, 'content'));
const mediaRefs = new Set();

function scanMediaRefs(val) {
  if (typeof val === 'string') {
    const matches = val.match(/\/media\/[^\s"')]+/g);
    if (matches) matches.forEach((m) => mediaRefs.add(m));
  } else if (Array.isArray(val)) {
    val.forEach(scanMediaRefs);
  } else if (val && typeof val === 'object') {
    Object.values(val).forEach(scanMediaRefs);
  }
}

for (const file of mdxFiles) {
  const raw = fs.readFileSync(file, 'utf8');
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push(`Missing YAML frontmatter in ${path.relative(root, file)}`);
    continue;
  }
  try {
    const fm = yaml.load(match[1]);
    scanMediaRefs(fm);
    scanMediaRefs(raw.slice(match[0].length));
  } catch (err) {
    errors.push(`Invalid YAML in ${path.relative(root, file)}: ${err.message}`);
  }
}

for (const ref of mediaRefs) {
  const diskPath = path.join(root, 'public', ref.replace(/^\//, ''));
  if (!fs.existsSync(diskPath)) {
    errors.push(`Missing media file referenced in MDX: ${ref}`);
  }
}

if (errors.length > 0) {
  console.error('CMS validation FAILED:');
  for (const err of errors) console.error('  -', err);
  process.exit(1);
}

console.log(
  `CMS validation PASSED: .pages.yml valid, ${mdxFiles.length} MDX files parsed, ${mediaRefs.size} media assets verified.`
);
