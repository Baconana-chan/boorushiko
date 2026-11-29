/**
 * Load `server/.env` (and a repo-root `.env` when present) into `process.env`.
 *
 * Node's loader never overwrites a variable that is already set, so a systemd
 * `EnvironmentFile=`, a pm2 `env:` block or an exported value still wins. Every
 * entry point calls this, because pm2 (`deploy/run.sh` → `node dist/index.js`)
 * does not read .env on its own.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Both `src/` (tsx) and `dist/` (compiled) sit one level below `server/`. */
const CANDIDATES = [
  path.resolve(here, '..', '.env'),
  path.resolve(here, '..', '..', '.env'),
];

/** Returns the env files that were found and loaded, most specific first. */
export function loadEnvFiles(): string[] {
  const loaded: string[] = [];
  for (const file of CANDIDATES) {
    if (!fs.existsSync(file)) continue;
    process.loadEnvFile(file);
    loaded.push(file);
  }
  return loaded;
}
