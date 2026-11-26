// main.ts — the hand-in program for Japan by the Numbers (Node 22, standard
// library only). The site itself is the static file tree in app/: this program
// copies app/ and screenshots/ into the output directory and writes
// dossier.json there with buildDossier from the vendored make.fun library,
// exactly as the competition's gate expects. The library file under vendor/
// is the kit's own copy and must stay byte for byte as the kit issued it,
// because the gate rebuilds the dossier with its copy and compares.
//
// Where the output goes: MAKEFUN_OUTPUT_DIR when set (local runs), otherwise
// /output (the grader's writable directory). Nothing is written beside this
// file: the repository directory is read-only while grading.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(repoDir, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// The caps buildDossier is called with are the gate's own (see the kit's
// starter): the dossier text is capped at 160 KiB, screenshots at 4 files of
// 256 KiB, and app/ at 993 entries and 16 MiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
