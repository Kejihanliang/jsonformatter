#!/usr/bin/env node

const { JSONFormatter } = require('../src/index.js');
const fs = require('fs');

const formatter = new JSONFormatter();
const input = fs.readFileSync(0, 'utf-8');
const minify = process.argv.includes('--minify');

try {
  console.log(minify ? formatter.minify(input) : formatter.format(input));
} catch {
  console.error('❌ Invalid JSON');
  process.exit(1);
}
