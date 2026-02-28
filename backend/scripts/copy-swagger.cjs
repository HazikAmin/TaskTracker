
const fs = require('fs');
const path = require('path');
const src = path.join(__dirname, '../src/swagger.ts');
const destDir = path.join(__dirname, '../dist');
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, path.join(destDir, 'swagger.ts'));
