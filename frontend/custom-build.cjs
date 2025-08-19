const fs = require('fs-extra');
const path = require('path');
const { execSync } = require('child_process');

const crmAppPath = path.resolve(__dirname, '../../crm/frontend');
const srcPath = path.resolve(__dirname, './src');
const overridePath = path.resolve(__dirname, './src_override');

console.log('Starting : Copying original src.');
fs.copySync(path.join(crmAppPath, 'src'), srcPath, { overwrite: true });
console.log('Completed : Copying original src.');

// If override folder exists, overlay it onto src so customizations persist across builds
if (fs.existsSync(overridePath)) {
	console.log('Starting : Applying overrides from src_override.');
	fs.copySync(overridePath, srcPath, { overwrite: true });
	console.log('Completed : Applying overrides.');
} else {
	console.log('No src_override folder found. Skipping overrides.');
}

execSync('yarn install', { stdio: 'inherit' });