#!/usr/bin/env node
import { readdirSync, copyFileSync, existsSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const reactAriaDir = 'node_modules/react-aria';

function fixDir(dir) {
  let fixed = 0;
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return 0;
  }
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      fixed += fixDir(fullPath);
    } else if (entry.name.endsWith('.js') && !entry.name.endsWith('.cjs')) {
      const mjsFile = fullPath.slice(0, -3) + '.mjs';
      if (!existsSync(mjsFile)) {
        copyFileSync(fullPath, mjsFile);
        fixed++;
      }
    } else if (entry.name.endsWith('.js.map') || entry.name.endsWith('.mjs.map')) {
      try {
        const content = readFileSync(fullPath, 'utf-8').trim();
        if (!content) {
          writeFileSync(fullPath, '{"version":3,"sources":[],"mappings":""}');
          fixed++;
        }
      } catch {}
    }
  }
  return fixed;
}

if (existsSync(reactAriaDir)) {
  const dirsToFix = [
    join(reactAriaDir, 'dist', 'exports'),
    join(reactAriaDir, 'dist', 'private'),
    join(reactAriaDir, 'i18n'),
  ];
  let total = 0;
  for (const dir of dirsToFix) {
    if (existsSync(dir)) {
      total += fixDir(dir);
    }
  }
  if (total > 0) {
    console.log(`Fixed ${total} missing/broken react-aria files`);
  }
} else {
  console.log('react-aria not found, skipping fix');
}
