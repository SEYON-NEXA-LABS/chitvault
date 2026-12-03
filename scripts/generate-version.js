const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

let commitId = 'dev';
try {
  commitId = execSync('git rev-parse --short HEAD', { stdio: 'pipe' }).toString().trim();
} catch (e) {
  commitId = 'dev';
}

const targetPath = path.join(__dirname, '..', 'lib', 'version.json');
fs.writeFileSync(targetPath, JSON.stringify({ commit: commitId }, null, 2) + '\n');

const swPath = path.join(__dirname, '..', 'public', 'sw.js');
if (fs.existsSync(swPath)) {
  const swContent = fs.readFileSync(swPath, 'utf8');
  const updatedSw = swContent.replace(
    /const CACHE_NAME = '[^']+';/,
    `const CACHE_NAME = 'chitvault-static-${commitId}';`
  );
  if (updatedSw !== swContent) {
    fs.writeFileSync(swPath, updatedSw);
  }
}

console.log(`[build-info] Auto-generated commit ID: ${commitId}`);
