/**
 * Vector and High-DPI Template Asset Generator for BuddyApiHub.
 * Generates transparent template icons for macOS/Windows tray & menu.
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const assetsDir = path.resolve(__dirname, '..', 'assets');
const menuDir = path.join(assetsDir, 'menu');

fs.mkdirSync(assetsDir, { recursive: true });
fs.mkdirSync(menuDir, { recursive: true });

// Python script to render flawless transparent PNGs
const pyScript = `
import os, math
from PIL import Image, ImageDraw

assets_dir = "${assetsDir}"
menu_dir = "${menuDir}"

def make_icon(size, draw_fn):
    scale = 4
    w, h = size * scale, size * scale
    im = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    draw = ImageDraw.Draw(im)
    draw_fn(draw, scale, w, h)
    return im.resize((size, size), Image.Resampling.LANCZOS)

def draw_tray(draw, s, w, h):
    cx, cy = w / 2, h / 2
    r_orbit = 8.2 * s
    draw.ellipse([cx - r_orbit, cy - r_orbit, cx + r_orbit, cy + r_orbit], outline=(0, 0, 0, 180), width=int(1.3 * s))
    
    nodes = []
    for angle in [-90, 30, 150]:
        rad = math.radians(angle)
        nx = cx + 5.8 * s * math.cos(rad)
        ny = cy + 5.8 * s * math.sin(rad)
        nodes.append((nx, ny))
    
    for nx, ny in nodes:
        draw.line([cx, cy, nx, ny], fill=(0, 0, 0, 255), width=int(1.8 * s))
    
    r_c = 2.4 * s
    draw.ellipse([cx - r_c, cy - r_c, cx + r_c, cy + r_c], fill=(0, 0, 0, 255))
    
    r_n = 2.0 * s
    for nx, ny in nodes:
        draw.ellipse([nx - r_n, ny - r_n, nx + r_n, ny + r_n], fill=(0, 0, 0, 255))

def draw_dashboard(draw, s, w, h):
    pad = 2 * s
    draw.rounded_rectangle([pad, pad + 1*s, w - pad, h - pad], radius=int(2*s), outline=(0,0,0,255), width=int(1.4*s))
    draw.line([pad, pad + 4.2*s, w - pad, pad + 4.2*s], fill=(0,0,0,255), width=int(1.3*s))
    draw.ellipse([pad + 2.5*s, pad + 2.4*s, pad + 4*s, pad + 3.9*s], fill=(0,0,0,255))
    draw.ellipse([pad + 5.5*s, pad + 2.4*s, pad + 7*s, pad + 3.9*s], fill=(0,0,0,255))

def draw_copy(draw, s, w, h):
    draw.rounded_rectangle([5.5*s, 5.5*s, 13.5*s, 14*s], radius=int(1.5*s), outline=(0,0,0,255), width=int(1.4*s))
    draw.line([3.5*s, 11*s, 3*s, 11*s], fill=(0,0,0,255), width=int(1.4*s))
    draw.line([3*s, 11*s, 3*s, 3*s], fill=(0,0,0,255), width=int(1.4*s))
    draw.line([3*s, 3*s, 10.5*s, 3*s], fill=(0,0,0,255), width=int(1.4*s))
    draw.line([10.5*s, 3*s, 10.5*s, 4*s], fill=(0,0,0,255), width=int(1.4*s))

def draw_browser(draw, s, w, h):
    cx, cy = w/2, h/2
    r = 6*s
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=(0,0,0,255), width=int(1.4*s))
    draw.line([cx-r, cy, cx+r, cy], fill=(0,0,0,255), width=int(1.2*s))
    draw.ellipse([cx - 2.8*s, cy-r, cx + 2.8*s, cy+r], outline=(0,0,0,255), width=int(1.2*s))

def draw_folder(draw, s, w, h):
    draw.polygon([
        (2.5*s, 4.5*s), (5.5*s, 4.5*s), (7*s, 6*s), (13.5*s, 6*s),
        (13.5*s, 12.5*s), (2.5*s, 12.5*s)
    ], outline=(0,0,0,255), fill=(0,0,0,0), width=int(1.4*s))

def draw_restart(draw, s, w, h):
    cx, cy = w/2, h/2
    r = 5*s
    draw.arc([cx-r, cy-r, cx+r, cy+r], start=45, end=330, fill=(0,0,0,255), width=int(1.4*s))
    draw.polygon([(cx+3.5*s, cy-5.5*s), (cx+7*s, cy-5.5*s), (cx+5*s, cy-2*s)], fill=(0,0,0,255))

def draw_quit(draw, s, w, h):
    cx, cy = w/2, h/2
    draw.line([cx, 2.5*s, cx, 7.5*s], fill=(0,0,0,255), width=int(1.5*s))
    r = 5.5*s
    draw.arc([cx-r, cy-r+1*s, cx+r, cy+r+1*s], start=315, end=225, fill=(0,0,0,255), width=int(1.4*s))

# Save tray template icons
tray_1x = make_icon(22, draw_tray)
tray_2x = make_icon(44, draw_tray)
tray_1x.save(os.path.join(assets_dir, "tray-iconTemplate.png"))
tray_1x.save(os.path.join(assets_dir, "tray-icon.png"))
tray_2x.save(os.path.join(assets_dir, "tray-iconTemplate@2x.png"))
tray_2x.save(os.path.join(assets_dir, "tray-icon@2x.png"))

# Save menu template icons
menu_drawers = {
    "dashboard": draw_dashboard,
    "copy": draw_copy,
    "browser": draw_browser,
    "folder": draw_folder,
    "restart": draw_restart,
    "quit": draw_quit
}
for name, fn in menu_drawers.items():
    m1x = make_icon(16, fn)
    m2x = make_icon(32, fn)
    m1x.save(os.path.join(menu_dir, f"{name}Template.png"))
    m1x.save(os.path.join(menu_dir, f"{name}.png"))
    m2x.save(os.path.join(menu_dir, f"{name}Template@2x.png"))
    m2x.save(os.path.join(menu_dir, f"{name}@2x.png"))
print("✓ Flawless transparent template icons created.")
`;

execSync(`python3 -c '${pyScript}'`);
console.log('[Assets] Generation complete.');
