const { app, Tray, Menu, clipboard, Notification, shell, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

class TrayManager {
  constructor(options = {}) {
    this.port = options.port || 8788;
    this.windowManager = options.windowManager;
    this.backendManager = options.backendManager;
    this.updateManager = options.updateManager || null;
    this.tray = null;
    this.apiUrl = `http://127.0.0.1:${this.port}/v1`;
    this.webUrl = `http://127.0.0.1:${this.port}/`;

    this.assetsDir = path.join(__dirname, '..', '..', 'assets');
    this.menuAssetsDir = path.join(this.assetsDir, 'menu');
    this.isMac = process.platform === 'darwin';
    this.trayIconPath = path.join(this.assetsDir, 'tray-icon.svg');
    this._menuIconCache = {};
  }

  getTrayIcon() {
    const svgPath = path.join(this.assetsDir, 'tray-icon.svg');
    if (fs.existsSync(svgPath)) {
      try {
        const { Resvg } = require('@resvg/resvg-js');
        const svg = fs.readFileSync(svgPath, 'utf8');
        const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 44 } });
        const pngBuffer = resvg.render().asPng();
        const img = nativeImage.createFromBuffer(pngBuffer, { scaleFactor: 2.0 });
        if (this.isMac) {
          img.setTemplateImage(true);
        }
        return img;
      } catch (e) {
        console.error('Failed to render tray-icon.svg:', e);
      }
    }
    const fallbackPath = path.join(this.assetsDir, this.isMac ? 'tray-iconTemplate.png' : 'tray-icon.png');
    if (fs.existsSync(fallbackPath)) {
      const img = nativeImage.createFromPath(fallbackPath);
      if (this.isMac) {
        img.setTemplateImage(true);
      }
      return img;
    }
    return nativeImage.createEmpty();
  }

  getMenuIcon(name) {
    if (this._menuIconCache[name]) {
      return this._menuIconCache[name];
    }

    const svgPath = path.join(this.menuAssetsDir, `${name}.svg`);
    if (fs.existsSync(svgPath)) {
      try {
        const { Resvg } = require('@resvg/resvg-js');
        const svg = fs.readFileSync(svgPath, 'utf8');
        // Render at 44px for Retina 2x sharpness inside a 22x22 pt menu row
        const resvg = new Resvg(svg, { fitTo: { mode: 'width', value: 44 } });
        const pngBuffer = resvg.render().asPng();
        const img = nativeImage.createFromBuffer(pngBuffer, { scaleFactor: 2.0 });
        if (this.isMac) {
          img.setTemplateImage(true);
        }
        this._menuIconCache[name] = img;
        return img;
      } catch (e) {
        console.error(`Failed to render menu svg ${name}.svg:`, e);
      }
    }

    const iconFileName = this.isMac ? `${name}Template.png` : `${name}.png`;
    const fullPath = path.join(this.menuAssetsDir, iconFileName);
    if (fs.existsSync(fullPath)) {
      const img = nativeImage.createFromPath(fullPath);
      if (this.isMac) {
        img.setTemplateImage(true);
      }
      this._menuIconCache[name] = img;
      return img;
    }
    return null;
  }

  setup() {
    const trayImage = this.getTrayIcon();
    this.tray = new Tray(trayImage);
    this.tray.setToolTip('BuddyApiHub - WorkBuddy API Gateway');

    this.updateMenu(true);

    this.tray.on('double-click', () => {
      this.windowManager.toggle();
    });
  }

  updateMenu(isRunning = true) {
    const statusText = isRunning ? `● 服务运行中 (端口: ${this.port})` : '○ 服务未运行';

    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'BuddyApiHub  v1.0.0',
        enabled: false
      },
      {
        label: statusText,
        enabled: false
      },
      { type: 'separator' },
      {
        label: '打开控制面板',
        icon: this.getMenuIcon('dashboard'),
        click: () => {
          this.windowManager.show();
        }
      },
      {
        label: '复制 API 基础地址 (/v1)',
        icon: this.getMenuIcon('copy'),
        click: () => {
          clipboard.writeText(this.apiUrl);
          new Notification({
            title: 'BuddyApiHub',
            body: `已复制 API 接口地址: ${this.apiUrl}`
          }).show();
        }
      },
      {
        label: '在默认浏览器中打开',
        icon: this.getMenuIcon('browser'),
        click: () => {
          shell.openExternal(this.webUrl);
        }
      },
      {
        label: '打开凭证数据目录 (accounts)',
        icon: this.getMenuIcon('folder'),
        click: () => {
          if (this.backendManager && this.backendManager.accountsDir) {
            shell.openPath(this.backendManager.accountsDir);
          }
        }
      },
      { type: 'separator' },
      {
        label: '重启网关服务',
        icon: this.getMenuIcon('restart'),
        click: async () => {
          new Notification({
            title: 'BuddyApiHub',
            body: '正在重启后端网关服务...'
          }).show();
          await this.backendManager.stop();
          await this.backendManager.start();
          await this.backendManager.waitForReady();
          this.updateMenu(true);
          new Notification({
            title: 'BuddyApiHub',
            body: '网关服务重启成功！'
          }).show();
        }
      },
      {
        label: '检查内核更新',
        icon: this.getMenuIcon('update'),
        click: () => {
          if (this.updateManager) {
            this.updateManager.checkForUpdates({ manual: true });
          }
        }
      },
      {
        label: '开机自动启动',
        type: 'checkbox',
        checked: app.getLoginItemSettings().openAtLogin,
        click: (item) => {
          app.setLoginItemSettings({ openAtLogin: item.checked });
        }
      },
      { type: 'separator' },
      {
        label: '退出 BuddyApiHub',
        icon: this.getMenuIcon('quit'),
        click: () => {
          this.windowManager.setQuitting(true);
          app.quit();
        }
      }
    ]);

    this.tray.setContextMenu(contextMenu);
  }
}

module.exports = TrayManager;
