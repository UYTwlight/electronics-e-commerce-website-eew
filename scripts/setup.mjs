import { existsSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
for (const dir of ['frontend', 'backend']) {
  const target = `${dir}/.env`;
  if (!existsSync(target)) {
    copyFileSync(`${dir}/.env.example`, target);
    if (dir === 'backend') {
      writeFileSync(target, readFileSync(target, 'utf8').replace('replace-with-a-long-random-secret', randomBytes(48).toString('hex')));
    }
  }
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'ci', '--prefix', dir], { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);
}
console.log('EEW ready. Run npm run demo or configure backend/.env and run npm run dev.');
