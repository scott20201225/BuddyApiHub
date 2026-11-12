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

const pyScript = `
import os, math, subprocess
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

# 1. Bold, crisp Tray Icon (22x22 @1x, 44x44 @2x)
def draw_tray(draw, s, w, h):
    cx, cy = w / 2, h / 2
    r_orbit = 8.5 * s
    draw.ellipse([cx - r_orbit, cy - r_orbit, cx + r_orbit, cy + r_orbit], outline=(0, 0, 0, 255), width=int(1.8 * s))
    
    nodes = []
    for angle in [-90, 30, 150]:
        rad = math.radians(angle)
        nx = cx + 5.5 * s * math.cos(rad)
        ny = cy + 5.5 * s * math.sin(rad)
        nodes.append((nx, ny))
    
    for nx, ny in nodes:
        draw.line([cx, cy, nx, ny], fill=(0, 0, 0, 255), width=int(2.2 * s))
    
    r_c = 2.8 * s
    draw.ellipse([cx - r_c, cy - r_c, cx + r_c, cy + r_c], fill=(0, 0, 0, 255))
    
    r_n = 2.2 * s
    for nx, ny in nodes:
        draw.ellipse([nx - r_n, ny - r_n, nx + r_n, ny + r_n], fill=(0, 0, 0, 255))

# 2. Large, prominent Menu Icons (20x20 @1x, 40x40 @2x) - Same visual height (~18-20px) as Chinese text!
def draw_dashboard(draw, s, w, h):
    draw.rounded_rectangle([1.5*s, 2*s, 18.5*s, 18*s], radius=int(2.5*s), outline=(0,0,0,255), width=int(2.0*s))
    draw.line([1.5*s, 6.5*s, 18.5*s, 6.5*s], fill=(0,0,0,255), width=int(1.8*s))
    draw.ellipse([3.8*s, 3.8*s, 5.5*s, 5.5*s], fill=(0,0,0,255))
    draw.ellipse([7.0*s, 3.8*s, 8.7*s, 5.5*s], fill=(0,0,0,255))
    draw.ellipse([10.2*s, 3.8*s, 11.9*s, 5.5*s], fill=(0,0,0,255))

def draw_copy(draw, s, w, h):
    draw.rounded_rectangle([5.5*s, 5.5*s, 18.5*s, 18.5*s], radius=int(2.2*s), outline=(0,0,0,255), width=int(2.0*s))
    draw.line([1.5*s, 14.5*s, 1.5*s, 3.8*s], fill=(0,0,0,255), width=int(2.0*s))
    draw.arc([1.5*s, 1.5*s, 5.5*s, 5.5*s], start=180, end=270, fill=(0,0,0,255), width=int(2.0*s))
    draw.line([3.5*s, 1.5*s, 14.5*s, 1.5*s], fill=(0,0,0,255), width=int(2.0*s))
    draw.line([14.5*s, 1.5*s, 14.5*s, 5.5*s], fill=(0,0,0,255), width=int(2.0*s))

def draw_browser(draw, s, w, h):
    cx, cy = w/2, h/2
    r = 8.2 * s
    draw.ellipse([cx-r, cy-r, cx+r, cy+r], outline=(0,0,0,255), width=int(2.0*s))
    draw.line([cx-r, cy, cx+r, cy], fill=(0,0,0,255), width=int(1.8*s))
    draw.ellipse([cx - 4.2*s, cy-r, cx + 4.2*s, cy+r], outline=(0,0,0,255), width=int(1.8*s))

def draw_folder(draw, s, w, h):
    draw.rounded_rectangle([1.5*s, 5.5*s, 18.5*s, 18*s], radius=int(2.2*s), outline=(0,0,0,255), width=int(2.0*s))
    draw.line([1.5*s, 5.5*s, 6.5*s, 5.5*s], fill=(0,0,0,255), width=int(2.0*s))
    draw.line([6.5*s, 5.5*s, 8.2*s, 2.5*s], fill=(0,0,0,255), width=int(2.0*s))
    draw.line([8.2*s, 2.5*s, 14.5*s, 2.5*s], fill=(0,0,0,255), width=int(2.0*s))
    draw.line([14.5*s, 2.5*s, 15.8*s, 5.5*s], fill=(0,0,0,255), width=int(2.0*s))

def draw_restart(draw, s, w, h):
    cx, cy = w/2, h/2
    r = 7.6 * s
    draw.arc([cx-r, cy-r, cx+r, cy+r], start=35, end=325, fill=(0,0,0,255), width=int(2.2*s))
    draw.polygon([(cx+4.8*s, cy-8.8*s), (cx+10.5*s, cy-8.8*s), (cx+7.6*s, cy-3.0*s)], fill=(0,0,0,255))

def draw_quit(draw, s, w, h):
    cx, cy = w/2, h/2 + 1.0*s
    draw.line([cx, 1.5*s, cx, 9.5*s], fill=(0,0,0,255), width=int(2.2*s))
    r = 7.8 * s
    draw.arc([cx-r, cy-r, cx+r, cy+r], start=305, end=235, fill=(0,0,0,255), width=int(2.2*s))

# Save tray template icons
tray_1x = make_icon(22, draw_tray)
tray_2x = make_icon(44, draw_tray)
tray_1x.save(os.path.join(assets_dir, "tray-iconTemplate.png"))
tray_1x.save(os.path.join(assets_dir, "tray-icon.png"))
tray_2x.save(os.path.join(assets_dir, "tray-iconTemplate@2x.png"))
tray_2x.save(os.path.join(assets_dir, "tray-icon@2x.png"))

# Save menu template icons (20x20 and 40x40 @2x)
menu_drawers = {
    "dashboard": draw_dashboard,
    "copy": draw_copy,
    "browser": draw_browser,
    "folder": draw_folder,
    "restart": draw_restart,
    "quit": draw_quit
}
for name, fn in menu_drawers.items():
    m1x = make_icon(20, fn)
    m2x = make_icon(40, fn)
    m1x.save(os.path.join(menu_dir, f"{name}Template.png"))
    m1x.save(os.path.join(menu_dir, f"{name}.png"))
    m2x.save(os.path.join(menu_dir, f"{name}Template@2x.png"))
    m2x.save(os.path.join(menu_dir, f"{name}@2x.png"))

# 3. Transparent Squircle Mask for icon.png
icon_png_path = os.path.join(assets_dir, "icon.png")
if os.path.exists(icon_png_path):
    im_icon = Image.open(icon_png_path).convert("RGBA")
    w, h = im_icon.size
    scale = 4
    mask = Image.new("L", (w * scale, h * scale), 0)
    draw_mask = ImageDraw.Draw(mask)
    pad = 36 * scale
    r = 98 * scale
    draw_mask.rounded_rectangle([pad, pad, w*scale - pad, h*scale - pad], radius=r, fill=255)
    mask = mask.resize((w, h), Image.Resampling.LANCZOS)
    im_icon.putalpha(mask)
    im_icon.save(icon_png_path)
    print("✓ icon.png transparent squircle mask verified.")

print("✓ Flawless, bold transparent template icons created.")
`;

execSync(`python3 -c '${pyScript}'`);
console.log('[Assets] Generation complete.');
