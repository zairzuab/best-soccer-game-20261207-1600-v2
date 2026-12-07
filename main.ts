// Deterministic offline hand-in. The repository is input-only; every write is below output.
import { chmodSync, cpSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
const repository = fileURLToPath(new URL('.', import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
if (output === resolve(repository)) throw new Error('Output must not be the repository.');
mkdirSync(output, { recursive: true, mode: 0o755 });
for (const folder of ['game', 'screenshots']) cpSync(join(repository, folder), join(output, folder), { recursive: true });
const dossier = buildDossier(output, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, game_max_files: 993, game_max_bytes: 50331648, game_path_max_bytes: 1000 });
if (dossier.byteLength > 1572864) throw new Error('Dossier exceeds competition limit.');
writeFileSync(join(output, 'dossier.json'), dossier, { mode: 0o644 });
// Explicit modes also defeat a restrictive host umask without modifying source files.
// The output directory itself is NEVER chmodded: in the grader /output is a
// root-owned mount point and chmodding it fails with EPERM (run_completes).
// Only the entries the program creates inside it are chmodded (it owns those).
function makePubliclyReadable(dir: string) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const target = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(target, 0o755);
      makePubliclyReadable(target);
    } else if (entry.isFile()) chmodSync(target, 0o644);
    else throw new Error('Non-regular output: ' + target);
  }
}
makePubliclyReadable(output);
console.log('PRISM RIVALS hand-in complete: ' + dossier.byteLength + ' dossier bytes.');
