import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { test, expect } from '@playwright/test';

// The published entry points must load in plain Node, without a bundler (SSR).
// Needs `npm run build:core` and `npm run build:react` first.
const root = path.resolve(__dirname, '../..');

const packages = [
  { name: '@rageshpikalmunde/rp-image-editor', exports: ['RpImageEditor', 'openEditorModal'] },
  { name: '@rageshpikalmunde/rp-image-editor-react', exports: ['RpImageEditorComponent', 'useRpImageEditor'] },
];

function exportedNames(inputType: 'module' | 'commonjs', load: string): string[] {
  const code = `console.log(JSON.stringify(Object.keys(${load})))`;
  const out = execFileSync(process.execPath, [`--input-type=${inputType}`, '-e', code], {
    cwd: root,
    encoding: 'utf8',
  });
  return JSON.parse(out);
}

for (const pkg of packages) {
  test(`${pkg.name} loads with import in Node`, () => {
    expect(exportedNames('module', `await import('${pkg.name}')`)).toEqual(expect.arrayContaining(pkg.exports));
  });

  test(`${pkg.name} loads with require in Node`, () => {
    expect(exportedNames('commonjs', `require('${pkg.name}')`)).toEqual(expect.arrayContaining(pkg.exports));
  });
}
