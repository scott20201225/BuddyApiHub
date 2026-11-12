# BuddyApiHub

> 基于 Electron 的 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 桌面包装外壳。

<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="BuddyApiHub Logo">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-blue?style=flat-square" alt="Platform">
  <img src="https://img.shields.io/badge/Electron-45.x-47848F?style=flat-square" alt="Electron">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=flat-square" alt="License">
</p>

---

## 简介

BuddyApiHub 是为 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 封装的桌面客户端外壳：

- **内嵌 Python 3.11**：无需在电脑预装 Python 或 Node.js 环境。
- **系统托盘常驻**：关闭主窗口后最小化至系统托盘，不占用任务栏或 Dock。
- **内核在线更新**：支持检查并更新官方上游内核源码。

---

## 📥 下载与安装

前往 [Releases 页面](https://github.com/scott20201225/BuddyApiHub/releases) 下载对应平台的安装包：

| 操作系统平台 | 芯片架构 | 安装包格式 | 说明 |
| :--- | :--- | :--- | :--- |
| **macOS** | **Apple Silicon (`arm64`)** | `.dmg` / `.zip` | M1 / M2 / M3 / M4 芯片 Mac |
| **macOS** | **Intel (`x64`)** | `.dmg` / `.zip` | Intel 处理器 Mac |
| **Windows** | **64 位 (`x64`)** | `.exe` / `.zip` | 常见 Windows 10/11 x64 设备 |
| **Windows** | **ARM64 (`arm64`)** | `.exe` / `.zip` | Windows on ARM 设备 |
| **Linux** | **x86_64 (`x64`)** | `.AppImage` / `.deb` | 主流 x64 Linux 发行版 |
| **Linux** | **AArch64 (`arm64`)** | `.AppImage` / `.tar.gz` | ARM64 Linux 设备 / 树莓派 |

### 🍎 macOS 提示“已损坏”解决方法

macOS 客户端未购买苹果开发者证书，若首次打开提示“已损坏，无法打开”，打开终端执行：

```bash
sudo xattr -r -d com.apple.quarantine /Applications/BuddyApiHub.app
```
回车并输入电脑密码即可正常运行。

---

## 🛠️ 本地开发

### 环境要求
- Node.js >= 18
- Python >= 3.9

```bash
# 1. 克隆代码仓库
git clone https://github.com/scott20201225/BuddyApiHub.git
cd BuddyApiHub

# 2. 安装依赖
npm install

# 3. 启动开发模式
npm start
```

---

## 📦 打包构建

```bash
# 当前系统打包
npm run build

# macOS 构建 (Apple Silicon / Intel)
npm run build:mac:arm64
npm run build:mac:x64

# Windows 构建 (x64 / ARM64)
npm run build:win:x64
npm run build:win:arm64

# Linux 构建 (x64 / ARM64)
npm run build:linux:x64
npm run build:linux:arm64
```

产物生成在 `dist/` 目录。

---

## 📄 开源许可证

本项目基于 [MIT 许可证](LICENSE) 开源。  
底层核心来自 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub)。
