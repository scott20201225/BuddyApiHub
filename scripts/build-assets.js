/**
 * High-DPI Vector & Raster Asset Generation for BuddyApiHub.
 * Converts SVGs into crisp macOS template icons, Retina PNGs, .icns, and Windows .ico.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const assetsDir = path.resolve(__dirname, '..', 'assets');
const menuDir = path.join(assetsDir, 'menu');
const tmpDir = '/tmp/buddy_apihub_assets_build';

fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(menuDir, { recursive: true });
fs.mkdirSync(tmpDir, { recursive: true });

// 1. Vector SVG Definitions
const SVGS = {
  // Master App Icon (512x512)
  'icon.svg': `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="50%" stop-color="#09090b"/>
      <stop offset="100%" stop-color="#030712"/>
    </linearGradient>
    
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85"/>
      <stop offset="45%" stop-color="#818cf8" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="#c084fc" stop-opacity="0.2"/>
    </linearGradient>

    <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.35"/>
      <stop offset="55%" stop-color="#6366f1" stop-opacity="0.15"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>

    <linearGradient id="cyanIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#6366f1"/>
    </linearGradient>

    <linearGradient id="indigoPurple" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#818cf8"/>
      <stop offset="100%" stop-color="#c084fc"/>
    </linearGradient>

    <linearGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="60%" stop-color="#7dd3fc"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>

    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="16" stdDeviation="24" flood-color="#000000" flood-opacity="0.6"/>
      <feDropShadow dx="0" dy="4" stdDeviation="12" flood-color="#38bdf8" flood-opacity="0.25"/>
    </filter>
  </defs>

  <rect x="36" y="36" width="440" height="440" rx="98" ry="98" fill="url(#bgGrad)" stroke="url(#borderGrad)" stroke-width="4.5" filter="url(#shadow)"/>
  <circle cx="256" cy="256" r="160" fill="url(#hubGlow)"/>

  <g transform="translate(256, 256)">
    <circle cx="0" cy="0" r="124" fill="none" stroke="url(#cyanIndigo)" stroke-width="4" stroke-dasharray="6 12" stroke-opacity="0.5"/>
    <path d="M 0,-105 L 91,52.5 L -91,52.5 Z" fill="none" stroke="url(#cyanIndigo)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M 0,105 L -91,-52.5 L 91,-52.5 Z" fill="none" stroke="url(#indigoPurple)" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round"/>

    <line x1="0" y1="-105" x2="0" y2="0" stroke="url(#cyanIndigo)" stroke-width="5" stroke-linecap="round"/>
    <line x1="91" y1="52.5" x2="0" y2="0" stroke="url(#cyanIndigo)" stroke-width="5" stroke-linecap="round"/>
    <line x1="-91" y1="52.5" x2="0" y2="0" stroke="url(#cyanIndigo)" stroke-width="5" stroke-linecap="round"/>

    <circle cx="0" cy="-105" r="18" fill="#18181b" stroke="#38bdf8" stroke-width="6"/>
    <circle cx="0" cy="-105" r="7" fill="#38bdf8"/>

    <circle cx="91" cy="52.5" r="18" fill="#18181b" stroke="#818cf8" stroke-width="6"/>
    <circle cx="91" cy="52.5" r="7" fill="#818cf8"/>

    <circle cx="-91" cy="52.5" r="18" fill="#18181b" stroke="#c084fc" stroke-width="6"/>
    <circle cx="-91" cy="52.5" r="7" fill="#c084fc"/>

    <circle cx="0" cy="0" r="38" fill="#09090b" stroke="url(#cyanIndigo)" stroke-width="6"/>
    <circle cx="0" cy="0" r="20" fill="url(#coreGrad)"/>
  </g>
</svg>`,

  // System Tray Template Icon (22x22 monochrome vector)
  'tray-icon.svg': `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 22" width="22" height="22">
  <g fill="none" stroke="black" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="11" cy="11" r="3.2"/>
    <circle cx="11" cy="3.5" r="1.8" fill="black"/>
    <line x1="11" y1="5.3" x2="11" y2="7.8"/>
    <circle cx="17.5" cy="14.8" r="1.8" fill="black"/>
    <line x1="16.0" y1="13.9" x2="13.8" y2="12.6"/>
    <circle cx="4.5" cy="14.8" r="1.8" fill="black"/>
    <line x1="6.0" y1="13.9" x2="8.2" y2="12.6"/>
    <circle cx="11" cy="11" r="8.2" stroke-width="1.2" stroke-dasharray="2.5 2.5" stroke-opacity="0.8"/>
  </g>
</svg>`,

  // Menu Template Icons (16x16 crisp vector)
  'menu/dashboard.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <rect x="2" y="2.5" width="12" height="11" rx="2"/>
    <line x1="2" y1="6" x2="14" y2="6"/>
    <circle cx="4.2" cy="4.2" r="0.6" fill="black"/>
    <circle cx="6.2" cy="4.2" r="0.6" fill="black"/>
  </svg>`,

  'menu/copy.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/>
    <path d="M3.5 10.5H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h6.5a1 1 0 0 1 1 1v0.5"/>
  </svg>`,

  'menu/browser.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="8" cy="8" r="6"/>
    <line x1="2" y1="8" x2="14" y2="8"/>
    <ellipse cx="8" cy="8" rx="3" ry="6"/>
  </svg>`,

  'menu/folder.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.6a1 1 0 0 1 .7.3L8 4.5h4.5A1.5 1.5 0 0 1 14 6v6a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 12V4.5z"/>
  </svg>`,

  'menu/restart.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9L2 6"/>
    <path d="M2 2.5v3.5h3.5"/>
  </svg>`,

  'menu/quit.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="black" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
    <path d="M8 2.2v4.8"/>
    <path d="M4.5 4.5a5.5 5.5 0 1 0 7 0"/>
  </svg>`
};

console.log('[Assets] 1. Saving vector SVGs...');
for (const [relPath, svgContent] of Object.entries(SVGS)) {
  const fullPath = path.join(assetsDir, relPath);
  fs.writeFileSync(fullPath, svgContent.trim());
  console.log(`  ✓ ${relPath}`);
}

function renderSvgToPng(svgPath, outPath, targetSize) {
  const tmpOut = path.join(tmpDir, path.basename(svgPath) + '.png');
  if (fs.existsSync(tmpOut)) fs.unlinkSync(tmpOut);
  // Render high-res buffer via qlmanage
  execSync(`qlmanage -t -s ${Math.max(targetSize * 2, 64)} -o "${tmpDir}" "${svgPath}" 2>/dev/null`);
  if (fs.existsSync(tmpOut)) {
    execSync(`sips -z ${targetSize} ${targetSize} "${tmpOut}" --out "${outPath}" >/dev/null 2>&1`);
  } else {
    throw new Error(`Failed to render SVG: ${svgPath}`);
  }
}

console.log('[Assets] 2. Rendering tray icons (1x & 2x)...');
const traySvg = path.join(assetsDir, 'tray-icon.svg');
renderSvgToPng(traySvg, path.join(assetsDir, 'tray-iconTemplate.png'), 22);
renderSvgToPng(traySvg, path.join(assetsDir, 'tray-iconTemplate@2x.png'), 44);
renderSvgToPng(traySvg, path.join(assetsDir, 'tray-icon.png'), 22);
renderSvgToPng(traySvg, path.join(assetsDir, 'tray-icon@2x.png'), 44);
console.log('  ✓ tray-iconTemplate.png (22x22)');
console.log('  ✓ tray-iconTemplate@2x.png (44x44)');

console.log('[Assets] 3. Rendering menu item template icons (16x16 & 32x32)...');
const menuItems = ['dashboard', 'copy', 'browser', 'folder', 'restart', 'quit'];
for (const item of menuItems) {
  const itemSvg = path.join(menuDir, `${item}.svg`);
  renderSvgToPng(itemSvg, path.join(menuDir, `${item}Template.png`), 16);
  renderSvgToPng(itemSvg, path.join(menuDir, `${item}Template@2x.png`), 32);
  renderSvgToPng(itemSvg, path.join(menuDir, `${item}.png`), 16);
  renderSvgToPng(itemSvg, path.join(menuDir, `${item}@2x.png`), 32);
  console.log(`  ✓ menu/${item}Template.png`);
}

console.log('[Assets] 4. Rendering 512x512 app icon & bundles...');
const iconSvg = path.join(assetsDir, 'icon.svg');
const iconPng = path.join(assetsDir, 'icon.png');
renderSvgToPng(iconSvg, iconPng, 512);

// macOS .icns
const iconsetDir = path.join(assetsDir, 'icon.iconset');
fs.mkdirSync(iconsetDir, { recursive: true });
const sizes = [16, 32, 64, 128, 256, 512];
for (const s of sizes) {
  execSync(`sips -z ${s} ${s} "${iconPng}" --out "${path.join(iconsetDir, `icon_${s}x${s}.png`)}" >/dev/null 2>&1`);
  if (s <= 256) {
    execSync(`sips -z ${s * 2} ${s * 2} "${iconPng}" --out "${path.join(iconsetDir, `icon_${s}x${s}@2x.png`)}" >/dev/null 2>&1`);
  }
}
execSync(`iconutil -c icns "${iconsetDir}" -o "${path.join(assetsDir, 'icon.icns')}"`);
fs.rmSync(iconsetDir, { recursive: true, force: true });
console.log('  ✓ icon.icns (macOS bundle)');

// Windows .ico
execSync(`python3 -c '
import os
from PIL import Image
assets = "${assetsDir}"
img = Image.open(os.path.join(assets, "icon.png"))
img.save(os.path.join(assets, "icon.ico"), format="ICO", sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])
print("  ✓ icon.ico (Windows multi-res)")
'`);

fs.rmSync(tmpDir, { recursive: true, force: true });
console.log('\n[Assets] All SVG and high-DPI assets successfully built!');
