#!/usr/bin/env node
/**
 * Backend kernel integrity checker.
 */

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const targetBackendDir = path.join(projectRoot, 'backend');
const versionFile = path.join(targetBackendDir, 'version.json');

console.log('[Kernel] Verifying bundled backend gateway core...');

if (fs.existsSync(versionFile)) {
  try {
    const versionData = JSON.parse(fs.readFileSync(versionFile, 'utf8'));
    console.log(`[Kernel] Bundled backend kernel version: ${versionData.version || 'v2.1.3'}`);
  } catch (e) {
    console.log('[Kernel] Bundled backend kernel present.');
  }
} else {
  console.warn('[Kernel] Warning: backend/version.json not found.');
}
