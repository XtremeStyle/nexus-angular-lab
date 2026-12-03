import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { adaptarLock } from '../scripts/recuperar-lock.mjs';
const pkg = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
const fixture = { name: 'base', version: '1.0.0', lockfileVersion: 3, packages: {
  '': { name: 'base', version: '1.0.0', dependencies: pkg.dependencies, devDependencies: pkg.devDependencies }
} };
for (const name of [...Object.keys(pkg.dependencies), ...Object.keys(pkg.devDependencies)]) fixture.packages['node_modules/' + name] = {version: 'fixture-only'};
for (let i=0;i<100;i++) fixture.packages['node_modules/fixture-' + i] = { version: 'fixture-only' };
const adapted = adaptarLock(fixture, pkg);
assert.equal(adapted.name, pkg.name);
assert.equal(adapted.version, pkg.version);
assert.equal(adapted.packages[''].version, pkg.version);
assert.equal(adapted.packages[''].engines.node, pkg.engines.node);
assert.equal(adapted.packages['node_modules/@angular/core'], fixture.packages['node_modules/@angular/core']);
assert.equal(fixture.name, 'base');
assert.throws(() => adaptarLock({...fixture, lockfileVersion:2},pkg));
assert.throws(() => adaptarLock(fixture,{...pkg,dependencies:{...pkg.dependencies, extra:'1.0.0'}}));
assert.throws(() => adaptarLock({...fixture,packages:{'':fixture.packages['']}},pkg));
console.log('OK - Adaptacion y rechazo de lockfiles incompatibles (datos sinteticos, sin red).');
