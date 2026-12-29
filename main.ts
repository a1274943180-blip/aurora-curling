// Aurora Curling — House of Ice: hand-in program for the make.fun curling bounty.
// The game itself is one self-contained page under game/; this script stages
// game/ and screenshots/ into the output folder and asks the vendored make.fun
// library to summarise them into dossier.json for the judges.
//
// Local dry run (outside the grader):
//   MAKEFUN_OUTPUT_DIR=/tmp/curling-out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

// Where the repository root is, and where the hand-in bundle should land.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const stagingDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the grader enforces, mirrored here so a local run refuses the same
// bundles the platform would: dossier text, screenshot count/size, and the
// overall size of the game folder.
const bountyLimits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageFolder(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) {
    throw new Error(`missing ${name}/ next to main.ts — nothing to hand in`);
  }
  cpSync(from, join(stagingDir, name), { recursive: true });
}

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

function main(): void {
  mkdirSync(stagingDir, { recursive: true });
  stageFolder('game');
  stageFolder('screenshots');

  const dossier = buildDossier(stagingDir, bountyLimits);
  const dossierPath = join(stagingDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);

  const shots = readdirSync(join(stagingDir, 'screenshots')).length;
  const gameFiles = countFiles(join(stagingDir, 'game'));
  const dossierKb = Math.round(statSync(dossierPath).size / 1024);
  console.log(`staged ${gameFiles} game file(s) and ${shots} screenshot(s) into ${stagingDir}`);
  console.log(`dossier.json written (${dossierKb} KiB)`);
}

main();
