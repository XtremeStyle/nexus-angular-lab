// Recupera el lockfile real del proyecto base; no inventa versiones ni instala paquetes.
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = 'https://raw.githubusercontent.com/danielamq/base_agular/master/package-lock.json';
const ordered = obj => JSON.stringify(Object.entries(obj ?? {}).sort(([a], [b]) => a.localeCompare(b)));

export function adaptarLock(lock, pkg) {
  if (lock?.lockfileVersion !== 3 || !lock.packages?.[''] || Object.keys(lock.packages).length < 100) {
    throw new Error('El archivo no parece ser el lockfile completo del repositorio base.');
  }
  const base = lock.packages[''];
  for (const section of ['dependencies', 'devDependencies']) {
    if (ordered(base[section]) !== ordered(pkg[section])) {
      throw new Error('Las dependencias de ' + section + ' no coinciden con package.json. No se sobrescribio nada.');
    }
    for (const name of Object.keys(pkg[section] ?? {})) {
      if (!lock.packages['node_modules/' + name]?.version) throw new Error('Falta la version resuelta de ' + name);
    }
  }
  return { ...lock, name: pkg.name, version: pkg.version, packages: {
    ...lock.packages, '': { ...base, name: pkg.name, version: pkg.version, engines: pkg.engines }
  } };
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length !== 0 && !(args.length === 2 && args[0] === '--from')) {
    throw new Error('Uso: npm run lock:base [-- --from ruta/al/package-lock.json]');
  }
  const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  const target = path.join(root, 'package-lock.json');
  try { await readFile(target); throw new Error('Ya existe package-lock.json. Se conserva; revisalo antes de sustituirlo.'); }
  catch (err) { if (err.code !== 'ENOENT') throw err; }
  let raw;
  if (args.length) raw = await readFile(path.resolve(args[1]), 'utf8');
  else {
    const res = await fetch(source, { signal: AbortSignal.timeout(30000) });
    if (!res.ok) throw new Error('GitHub respondio HTTP ' + res.status);
    raw = await res.text();
  }
  const adapted = adaptarLock(JSON.parse(raw), pkg);
  await writeFile(target, JSON.stringify(adapted, null, 2) + '\n', { flag: 'wx' });
  console.log('Lockfile original recuperado y adaptado. Ejecuta npm ci.');
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch(err => { console.error('No se pudo recuperar el lockfile: ' + err.message); process.exitCode = 1; });
}
