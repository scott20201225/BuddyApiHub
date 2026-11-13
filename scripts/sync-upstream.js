#!/usr/bin/env node
/**
 * Synchronize official upstream backend code from GitHub latest release.
 * Rule:
 * 1. Must fetch the latest official release corresponding code from
 *    https://github.com/ardeyouxipianyi/workbuddy2api-hub.
 * 2. If fetching fails, the build MUST abort immediately with non-zero exit code.
 * 3. Only when fetching succeeds (or already latest) may packaging proceed.
 * 4. The kernel version in backend/version.json must be synchronously updated.
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const { execSync } = require('child_process');

const REPO_OWNER = 'ardeyouxipianyi';
const REPO_NAME = 'workbuddy2api-hub';
const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}.git`;

const projectRoot = path.resolve(__dirname, '..');
const targetBackendDir = path.join(projectRoot, 'backend');
const cacheDir = path.join(projectRoot, 'node_modules', '.cache', 'upstream-release');

console.log('[Sync] === Upstream Kernel Synchronizer ===');
console.log(`[Sync] Official Repository: ${REPO_URL}`);

/**
 * Resolves the latest release tag via GitHub HTTP redirect (avoids API rate limit)
 */
function resolveLatestReleaseTagViaHttp() {
  return new Promise((resolve, reject) => {
    const url = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases/latest`;
    const req = https.request(url, {
      method: 'HEAD',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; BuddyApiHub/1.0.2; +https://github.com/scott20201225/BuddyApiHub)'
      }
    }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        const match = res.headers.location.match(/\/releases\/tag\/([^/?#]+)/);
        if (match && match[1]) {
          return resolve(match[1]);
        }
      }
      reject(new Error(`Failed to resolve latest release tag via HTTP (HTTP status: ${res.statusCode})`));
    });
    req.on('error', reject);
    req.setTimeout(10000, () => {
      req.destroy();
      reject(new Error('Timeout resolving latest release tag via HTTP'));
    });
    req.end();
  });
}

/**
 * Fallback to git ls-remote to find the newest tag
 */
function resolveLatestTagViaGit() {
  try {
    const output = execSync(`git ls-remote --tags --refs ${REPO_URL}`, {
      encoding: 'utf8',
      timeout: 15000,
      stdio: ['ignore', 'pipe', 'ignore']
    });
    const tags = [];
    const lines = output.trim().split('\n');
    for (const line of lines) {
      const match = line.match(/refs\/tags\/(v[0-9]+(?:\.[0-9]+)+)/);
      if (match && match[1]) {
        tags.push(match[1]);
      }
    }
    if (tags.length === 0) return null;
    tags.sort((a, b) => {
      const pa = a.replace(/^v/, '').split('.').map(Number);
      const pb = b.replace(/^v/, '').split('.').map(Number);
      for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        const na = pa[i] || 0;
        const nb = pb[i] || 0;
        if (na !== nb) return na - nb;
      }
      return 0;
    });
    return tags[tags.length - 1];
  } catch (e) {
    return null;
  }
}

async function getLatestReleaseTag() {
  try {
    const tag = await resolveLatestReleaseTagViaHttp();
    if (tag) return tag;
  } catch (err) {
    console.warn(`[Sync] HTTP tag resolution warning: ${err.message}. Trying git ls-remote...`);
  }

  const gitTag = resolveLatestTagViaGit();
  if (gitTag) return gitTag;

  throw new Error('无法解析官方 GitHub 仓库最新 release 版本！网络请求或 git 连接失败。');
}

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '__pycache__' && entry.name !== '.git') {
        copyDirRecursive(s, d);
      }
    } else if (entry.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

async function main() {
  let latestTag;
  try {
    console.log('[Sync] 正在检测官方最新 release 标签...');
    latestTag = await getLatestReleaseTag();
    console.log(`[Sync] 官方最新 release 标签为: ${latestTag}`);
  } catch (err) {
    console.error(`\n[Sync] ❌ 失败: ${err.message}`);
    console.error('[Sync] 按照严格构建要求，未拉取到官方最新 release 则打包直接失败！\n');
    process.exit(1);
  }

  // Support lightweight check mode for auto-sync cron workflows
  if (process.argv.includes('--check-only')) {
    const versionFile = path.join(targetBackendDir, 'version.json');
    let currentVersion = null;
    if (fs.existsSync(versionFile)) {
      try {
        currentVersion = JSON.parse(fs.readFileSync(versionFile, 'utf8')).version;
      } catch (e) {}
    }
    const hasUpdate = (currentVersion !== latestTag);
    console.log(`[Sync] Integrated kernel: ${currentVersion || 'none'}`);
    console.log(`[Sync] Official upstream:  ${latestTag}`);
    console.log(`[Sync] Has new release:   ${hasUpdate}`);
    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `has_update=${hasUpdate}\n`);
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `latest_tag=${latestTag}\n`);
      fs.appendFileSync(process.env.GITHUB_OUTPUT, `current_version=${currentVersion || ''}\n`);
    }
    return;
  }

  // 1. Fetch release files into cache directory
  fs.mkdirSync(path.dirname(cacheDir), { recursive: true });
  let fetchSuccess = false;

  console.log(`[Sync] 正在拉取官方 release [${latestTag}] 源码...`);
  try {
    fs.rmSync(cacheDir, { recursive: true, force: true });
    execSync(`git clone --depth 1 --branch ${latestTag} ${REPO_URL} "${cacheDir}"`, {
      stdio: ['ignore', 'inherit', 'inherit'],
      timeout: 60000
    });
    fetchSuccess = true;
  } catch (gitErr) {
    console.warn(`[Sync] git clone 失败 (${gitErr.message})，尝试直接下载 release zipball 兜底...`);
    try {
      const zipUrl = `https://codeload.github.com/${REPO_OWNER}/${REPO_NAME}/zip/refs/tags/${latestTag}`;
      const AdmZip = require('adm-zip');
      const tempZipPath = path.join(projectRoot, 'node_modules', '.cache', `upstream-${latestTag}.zip`);

      await new Promise((resolve, reject) => {
        const fileStream = fs.createWriteStream(tempZipPath);
        https.get(zipUrl, (res) => {
          if (res.statusCode !== 200) {
            return reject(new Error(`下载 release zip 失败，HTTP ${res.statusCode}`));
          }
          res.pipe(fileStream);
          fileStream.on('finish', () => {
            fileStream.close();
            resolve();
          });
        }).on('error', reject);
      });

      const zip = new AdmZip(tempZipPath);
      zip.extractAllTo(path.dirname(cacheDir), true);
      const extractedRoot = path.join(path.dirname(cacheDir), `${REPO_NAME}-${latestTag.replace(/^v/, '')}`);
      if (fs.existsSync(extractedRoot)) {
        fs.renameSync(extractedRoot, cacheDir);
        fetchSuccess = true;
      }
      fs.rmSync(tempZipPath, { force: true });
    } catch (zipErr) {
      console.error(`[Sync] zipball 下载亦失败: ${zipErr.message}`);
    }
  }

  if (!fetchSuccess || !fs.existsSync(cacheDir)) {
    console.error('\n[Sync] ❌ 无法拉取官方 release 源码，拉取失败，打包中止！\n');
    process.exit(1);
  }

  // 2. Synchronize files into backend/
  console.log(`[Sync] 正在将最新代码同步至 ${targetBackendDir}...`);
  fs.mkdirSync(targetBackendDir, { recursive: true });

  const entries = fs.readdirSync(cacheDir);
  let pyCount = 0;
  for (const file of entries) {
    const fullSource = path.join(cacheDir, file);
    const fullTarget = path.join(targetBackendDir, file);

    if (file.endsWith('.py')) {
      fs.copyFileSync(fullSource, fullTarget);
      pyCount++;
    } else if (file === 'dashboard.html') {
      fs.copyFileSync(fullSource, fullTarget);
    } else if (['catalog', 'pricing'].includes(file)) {
      copyDirRecursive(fullSource, fullTarget);
    }
  }

  // 3. Synchronously write version.json
  const versionInfo = {
    version: latestTag,
    releaseTag: latestTag,
    installedAt: new Date().toISOString(),
    source: 'official-github-release',
    repo: `${REPO_OWNER}/${REPO_NAME}`
  };
  fs.writeFileSync(
    path.join(targetBackendDir, 'version.json'),
    JSON.stringify(versionInfo, null, 2),
    'utf8'
  );

  console.log(`[Sync]   ✓ 同步了 ${pyCount} 个 Python 内核模块及配置`);
  console.log(`[Sync]   ✓ 已同步写入 backend/version.json (${latestTag})`);
  console.log(`[Sync] 🎉 官方内核代码已与最新 release [${latestTag}] 保持一致，允许打包！\n`);
}

main().catch((err) => {
  console.error('[Sync] 发生未预期错误:', err);
  process.exit(1);
});
