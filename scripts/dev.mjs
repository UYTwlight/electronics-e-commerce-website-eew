import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';

const root = fileURLToPath(new URL('..', import.meta.url));
process.chdir(root);
const env = { ...process.env };
const children = [];
let mongo;
let stopping = false;
async function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  await mongo?.stop();
  process.exit(code);
}
process.on('SIGINT', () => stop());
process.on('SIGTERM', () => stop());
try {
  if (process.argv.includes('--demo')) {
    const { MongoMemoryServer } = await import('../backend/node_modules/mongodb-memory-server/index.js');
    console.log('Starting isolated demo MongoDB (first run downloads MongoDB)...');
    mongo = await MongoMemoryServer.create();
    Object.assign(env, {
      MONGODB_URI: mongo.getUri('eew_demo'), JWT_PRIVATE_KEY: randomBytes(48).toString('hex'),
      BCRYPT_SALT_ROUNDS: '10', SUCCESS_STATUS: '200', BAD_REQUEST_STATUS: '400',
      SERVER_ERROR_STATUS: '500', PORT: '5000', FRONTEND_BASE_URL: 'http://localhost:5173',
      VITE_APP_BACKEND_BASE_URL: '/api'
    });
    await new Promise((resolve, reject) => {
      const seed = spawn(process.execPath, ['scripts/seed-demo.js'], { cwd: `${root}/backend`, env, stdio: 'inherit' });
      seed.on('error', reject);
      seed.on('exit', code => code === 0 ? resolve() : reject(new Error(`Seed failed: ${code}`)));
    });
  } else if (!existsSync('backend/.env')) {
    throw new Error('Run npm run setup first and configure backend/.env.');
  }
  for (const [cwd, args] of [
    [`${root}/backend`, ['index.js']],
    [`${root}/frontend`, ['node_modules/vite/bin/vite.js', '--host', '127.0.0.1', '--port', '5173', '--strictPort']]
  ]) {
    const child = spawn(process.execPath, args, { cwd, env, stdio: 'inherit' });
    children.push(child);
    child.on('error', error => { console.error(error.message); stop(1); });
    child.on('exit', code => { if (!stopping) stop(code || 0); });
  }
  console.log('EEW: http://localhost:5173 | API: http://localhost:5000/api/health');
} catch (error) {
  console.error(error.message);
  await stop(1);
}
