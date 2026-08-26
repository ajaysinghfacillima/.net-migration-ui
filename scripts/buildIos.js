const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const workspace = path.join(root, 'ios', 'MigrationTool.xcworkspace');
const project = path.join(root, 'ios', 'MigrationTool.xcodeproj');
const args = workspaceExists(workspace)
  ? ['-workspace', workspace, '-scheme', 'MigrationTool', '-configuration', 'Release']
  : ['-project', project, '-scheme', 'MigrationTool', '-configuration', 'Release'];

if (!fs.existsSync(project) && !fs.existsSync(workspace)) {
  throw new Error('Neither the iOS Xcode project nor workspace is present.');
}

const result = spawnSync('xcodebuild', args, { cwd: root, stdio: 'inherit', shell: process.platform === 'win32' });
if (result.error) throw result.error;
process.exit(result.status ?? 1);

function workspaceExists(value) { return fs.existsSync(value); }
