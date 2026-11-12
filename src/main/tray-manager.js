const { app, Tray, Menu, clipboard, Notification, shell, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

class TrayManager {
  constructor(options = {}) {
    this.port = options.port || 8788;
    this.windowManager = options.windowManager;
    this.backendManager = options.backendManager;
    this.tray = null;
    this.apiUrl = `http://127.0.0.1:${this.port}/v1`;
    this.webUrl = `http://127.0.0.1:${this.port}/`;

    this.assetsDir = path.join(__dirname, '..', '..', 'assets');
    this.menuAssetsDir = path.join(this.assetsDir, 'menu');
    this.isMac = process.platform === 'darwin';

    // On macOS, use Template image so system adapts to dark/light theme automatically
    const trayIconFileName = this.isMac ? 'tray-iconTemplate.png' : 'tray-icon.png';
    this.trayIconPath = path.join(this.assetsDir, trayIconFileName);
  }

  getMenuIcon(name) {
    const iconFileName = this.isMac ? `${name}Template.png` : `${name}.png`;
    const fullPath = path.join(this.menuAssetsDir, iconFileName);
    if (fs.existsSync(fullPath)) {
      const img = nativeImage.createFromPath(fullPath);
      if (this.isMac) {
        img.setTemplateImage(true);
      }
      return img.resize({ width: 16, height: 16 });
    }
    return null;
  }

  setup() {
    let trayImage = nativeImage.createFromPath(this.trayIconPath);
    if (this.isMac) {
      trayImage.setTemplateImage(true);
    }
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
