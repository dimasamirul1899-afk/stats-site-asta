// Entry driver for the Statistik Indonesia site (Node 22, standard library
// only). The site itself is the plain static files in app/ — ES modules and
// CSS, no build step, nothing fetched from the network. This program's only
// job is to hand the entry in: it stages app/ and screenshots/ under the
// output directory and writes dossier.json there, using the vendored
// make.fun library (vendor/makefun-frontend.ts, left untouched: the scorer
// rebuilds the dossier from its own copy and expects a byte-for-byte match).
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grading container MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps for this competition: the text budget shapes the
// dossier; the rest refuse entries the scorer would refuse anyway.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function stage() {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
  const shots = join(repoRoot, 'screenshots');
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  if (existsSync(shots)) cpSync(shots, join(outDir, 'screenshots'), { recursive: true });
}

function human(n: number): string {
  return n.toLocaleString('en-US');
}

// When buildDossier refuses, list every problem it would find instead of
// only the first, so a local run shows the whole picture at once.
function audit(dir: string): string[] {
  const problems: string[] = [];
  const appDir = join(dir, 'app');
  let entries = 0;
  let bytes = 0;
  const walk = (rel: string) => {
    let items;
    try {
      items = readdirSync(rel === '' ? appDir : join(appDir, rel), { withFileTypes: true });
    } catch {
      problems.push(`app/${rel === '' ? '' : rel + '/'} cannot be read`);
      return;
    }
    for (const item of items) {
      const path = rel === '' ? item.name : `${rel}/${item.name}`;
      entries += 1;
      const full = join(appDir, path);
      const st = statSync(full);
      if (st.isDirectory()) walk(path);
      else if (st.isFile()) bytes += st.size;
      else problems.push(`app/${path} is not a plain file`);
    }
  };
  if (!existsSync(appDir)) problems.push('app/ is missing');
  else walk('');
  if (entries > (caps.app_max_files ?? Infinity)) problems.push(`app/ has ${human(entries)} entries (max ${human(caps.app_max_files!)})`);
  if (bytes > (caps.app_max_bytes ?? Infinity)) problems.push(`app/ totals ${human(bytes)} bytes (max ${human(caps.app_max_bytes!)})`);
  const index = join(appDir, 'index.html');
  if (existsSync(index) && statSync(index).size > 1048576) problems.push('app/index.html is over 1 MiB');

  const shotsDir = join(dir, 'screenshots');
  if (!existsSync(shotsDir)) {
    problems.push('screenshots/ is missing');
  } else {
    const shots = readdirSync(shotsDir).filter((n) => !n.startsWith('.')).sort();
    if (shots.length === 0) problems.push('screenshots/ holds no image');
    if (shots.length > 4) problems.push(`screenshots/ has ${shots.length} files (max 4)`);
    for (const name of shots) {
      const full = join(shotsDir, name);
      if (!statSync(full).isFile()) continue;
      const size = statSync(full).size;
      if (size > 262144) problems.push(`screenshots/${name} is ${human(size)} bytes (max 262,144)`);
      const head = readFileSync(full).subarray(0, 8);
      const isPng = head.equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
      const isJpeg = head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff;
      if (!isPng && !isJpeg) problems.push(`screenshots/${name} is neither PNG nor JPEG`);
    }
  }
  return problems;
}

stage();
try {
  writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, caps));
  console.log(`dossier.json written to ${outDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  const found = audit(outDir);
  console.error(`main.ts: no dossier.json written (${found.length} problem${found.length === 1 ? '' : 's'}):`);
  for (const line of found) console.error(`  - ${line}`);
  console.error(`(buildDossier stopped at: ${err.message})`);
  process.exitCode = 1;
}
