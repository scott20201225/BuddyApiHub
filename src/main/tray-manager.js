const { app, Tray, Menu, clipboard, Notification, shell } = require('electron');
const path = require('path');

class TrayManager {
  constructor(options = {}) {
    this.port = options.port || 8788;
    this.windowManager = options.windowManager;
    this.backendManager = options.backendManager;
    this.tray = null;
    this.apiUrl = `http://127.0.0.1:${this.port}/v1`;
    this.webUrl = `http://127.0.0.1:${this.port}/`;

    const isMac = process.platform === 'darwin';
    this.trayIconPath = path.join(
      __dirname,
      '..',
      '..',
      'assets',
      isMac ? 'tray-icon.png' : 'icon.png'
    );
  }

  setup() {
    this.tray = new Tray(this.trayIconPath);
    this.tray.setToolTip('BuddyApiHub - WorkBuddy API Gateway');

    this.updateMenu(true);

    this.tray.on('double-click', () => {
      this.windowManager.toggle();
    });
  }

  updateMenu(isRunning = true) {
    const statusText = isRunning ? `🟢 服务运行中 (端口: ${this.port})` : '🔴 服务未运行';

    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'BuddyApiHub',
        enabled: false,
        icon: this.trayIconPath
      },
      {
        label: statusText,
        enabled: false
      },
      { type: 'separator' },
      {
        label: '🪟 打开控制面板',
        click: () => {
          this.windowManager.show();
        }
      },
      {
        label: '📋 复制 API 基础地址 (/v1)',
        click: () => {
          clipboard.writeText(this.apiUrl);
          new Notification({
            title: 'BuddyApiHub',
            body: `已复制 API 接口地址: ${this.apiUrl}`
          }).show();
        }
      },
      {
        label: '🌐 在默认浏览器中打开',
        click: () => {
          shell.openExternal(this.webUrl);
        }
      },
      {
        label: '📁 打开凭证数据目录 (accounts)',
        click: () => {
          if (this.backendManager && this.backendManager.accountsDir) {
            shell.openPath(this.backendManager.accountsDir);
          }
        }
      },
      { type: 'separator' },
      {
        label: '🔄 重启网关服务',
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
        label: '🚀 开机自动启动',
        type: 'checkbox',
        checked: app.getLoginItemSettings().openAtLogin,
        click: (item) => {
          app.setLoginItemSettings({ openAtLogin: item.checked });
        }
      },
      { type: 'separator' },
      {
        label: '❌ 彻底退出 BuddyApiHub',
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
