/**
 * Marks dist/esm as ES modules and dist/cjs as CommonJS, so Node reads each
 * build in the right format whatever the package-level `type` is.
 */
const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, '..', 'dist');
for (const [dir, type] of [['esm', 'module'], ['cjs', 'commonjs']]) {
  fs.writeFileSync(
    path.join(distDir, dir, 'package.json'),
    JSON.stringify({ type }, null, 2),
  );
}
console.log('Module type markers written: dist/esm/package.json, dist/cjs/package.json');
