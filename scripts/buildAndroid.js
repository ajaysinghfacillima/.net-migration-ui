const { spawnSync } = require('child_process');
const path = require('path');

const command = process.platform === 'win32' ? 'gradlew.bat' : './gradlew';
const result = spawnSync(command, ['assembleRelease'], {
  cwd: path.resolve(__dirname, '..', 'android'),
  stdio: 'inherit',
  shell: process.platform === 'win32',
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
