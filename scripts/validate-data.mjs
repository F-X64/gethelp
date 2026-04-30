/**
 * Data validation script for GetHelp.
 *
 * Checks:
 *  1. resources.json — required fields, valid category, phone format, known country code
 *  2. translations.ts — every language exports all required translation keys
 *
 * Run with: node scripts/validate-data.mjs
 * Exit code 1 on any failure so it blocks CI.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

// ─── helpers ─────────────────────────────────────────────────────────────────

let errors = 0;

function fail(message) {
  console.error(`  FAIL  ${message}`);
  errors++;
}

function pass(message) {
  console.log(`  OK    ${message}`);
}

// ─── 1. resources.json ───────────────────────────────────────────────────────

console.log('\n── resources.json ──────────────────────────────────────────────');

const VALID_CATEGORIES = new Set(['crisis', 'emergency', 'youth', 'family', 'addiction']);

const KNOWN_COUNTRIES = new Set([
  'AL','AD','AT','BY','BE','BA','BG','HR','CZ','DK','EE','FI','FR','DE',
  'GR','HU','IS','IE','IT','LV','LI','LT','LU','MT','MD','MC','ME','NL',
  'MK','NO','PL','PT','RO','SM','RS','SK','SI','ES','SE','CH','UA','GB',
  'US','CA','AU',
]);

// Phone must only contain digits, spaces, +, (, ), -, #
const PHONE_RE = /^[0-9 +\-()#]+$/;

let resources;
try {
  resources = JSON.parse(readFileSync(join(root, 'src/data/resources.json'), 'utf8'));
} catch (e) {
  fail(`Could not parse resources.json: ${e.message}`);
  process.exit(1);
}

if (!Array.isArray(resources)) {
  fail('resources.json must be a JSON array');
  process.exit(1);
}

const seenIds = new Set();

for (const r of resources) {
  const prefix = `[${r.id ?? '(no id)'}]`;

  // Required string fields
  for (const field of ['id', 'name', 'description', 'available']) {
    if (typeof r[field] !== 'string' || r[field].trim() === '') {
      fail(`${prefix} missing or empty required field: "${field}"`);
    }
  }

  // Unique id
  if (r.id) {
    if (seenIds.has(r.id)) {
      fail(`${prefix} duplicate id`);
    }
    seenIds.add(r.id);
  }

  // country — required and must be a known code
  if (typeof r.country !== 'string' || !KNOWN_COUNTRIES.has(r.country)) {
    fail(`${prefix} unknown or missing country code: "${r.country}"`);
  }

  // category
  if (!VALID_CATEGORIES.has(r.category)) {
    fail(`${prefix} invalid category: "${r.category}" (allowed: ${[...VALID_CATEGORIES].join(', ')})`);
  }

  // priority
  if (typeof r.priority !== 'number' || !Number.isInteger(r.priority) || r.priority < 1) {
    fail(`${prefix} priority must be a positive integer`);
  }

  // free
  if (typeof r.free !== 'boolean') {
    fail(`${prefix} "free" must be a boolean`);
  }

  // phone — null or valid format
  if (r.phone !== null) {
    if (typeof r.phone !== 'string' || !PHONE_RE.test(r.phone)) {
      fail(`${prefix} invalid phone format: "${r.phone}"`);
    }
  }

  // chat — null or looks like a URL
  if (r.chat !== null) {
    if (typeof r.chat !== 'string' || !r.chat.startsWith('http')) {
      fail(`${prefix} chat must be null or an http(s) URL`);
    }
  }

  // At least one contact method
  if (!r.phone && !r.chat) {
    fail(`${prefix} must have at least one of: phone, chat`);
  }

  // languages array
  if (!Array.isArray(r.languages) || r.languages.length === 0) {
    fail(`${prefix} languages must be a non-empty array`);
  }
}

if (errors === 0) pass(`${resources.length} resources validated`);

// ─── 2. translations.ts — key completeness ───────────────────────────────────

console.log('\n── translations.ts ─────────────────────────────────────────────');

const translationsRaw = readFileSync(join(root, 'src/data/translations.ts'), 'utf8');

// Extract the language codes defined in the translations object
const langBlockRe = /^\s{2}([a-z]{2}):\s*\{/gm;
const langs = [];
let m;
while ((m = langBlockRe.exec(translationsRaw)) !== null) {
  langs.push(m[1]);
}

if (langs.length === 0) {
  fail('Could not detect any language entries in translations.ts');
  process.exit(1);
}

// Extract all keys from the Translation type definition
const typeMatch = translationsRaw.match(/export type Translation\s*=\s*\{([^}]+)\}/s);
if (!typeMatch) {
  fail('Could not find Translation type definition in translations.ts');
  process.exit(1);
}

const requiredKeys = [...typeMatch[1].matchAll(/^\s{2}(\w+):/gm)].map(k => k[1]);

// For each language block, collect what keys it defines
// Split the file into per-language sections between top-level keys
for (const lang of langs) {
  // Match the block for this language: "  de: {" up to the matching closing "  },"
  const blockRe = new RegExp(`  ${lang}:\\s*\\{([\\s\\S]*?)\\n  \\}`, 'g');
  const blockMatch = blockRe.exec(translationsRaw);
  if (!blockMatch) {
    fail(`Could not parse block for language "${lang}"`);
    continue;
  }
  const blockContent = blockMatch[1];
  const definedKeys = [...blockContent.matchAll(/^\s{4}(\w+):/gm)].map(k => k[1]);

  const missing = requiredKeys.filter(k => !definedKeys.includes(k));
  if (missing.length > 0) {
    fail(`Language "${lang}" is missing keys: ${missing.join(', ')}`);
  } else {
    pass(`Language "${lang}" has all ${requiredKeys.length} required keys`);
  }
}

// ─── Summary ─────────────────────────────────────────────────────────────────

console.log('');
if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).\n`);
  process.exit(1);
} else {
  console.log('All checks passed.\n');
}
