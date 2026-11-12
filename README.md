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

## 项目背景

`workbuddy2api-hub` 本身通过命令行运行，日常使用时如果关闭终端窗口代理服务就会中断；且官方上游更新内核时，需要手动拉取代码或重新配置。

BuddyApiHub 为其提供了一个跨平台的桌面包装外壳：

1. **双击启动**：无需打开终端运行脚本，双击应用图标即可在后台拉起 Python 网关服务；
2. **托盘常驻**：关闭窗口自动最小化至系统托盘，不占用 macOS Dock 栏或 Windows 任务栏；
3. **内核在线更新**：直接检测上游官方仓库 `ardeyouxipianyi/workbuddy2api-hub` 的 Release 版本，可在应用内直接更新内核代码并重启服务，无需重新下载客户端安装包；
4. **内置便携 Python**：安装包内嵌便携 Python 3.11 运行时，电脑无需提前安装 Python 或 Node.js 环境；
5. **跨平台支持**：适配 macOS、Windows、Linux 主流芯片架构。

---

## 🔄 内核更新流程与跨平台处理

客户端将桌面外壳与内核代码分开管理，内核更新流程如下：

```mermaid
flowchart TD
    A["桌面应用启动 (自动检查) / 托盘菜单「检查内核更新」"] --> B["比对官方 GitHub 最新 Release Tag"]
    B -->|已是最新| C["保持静默 (手动检查时提示已是最新)"]
    B -->|发现新版本| D["弹出提示：发现官方内核新版本"]
    D -->|稍后提醒| E["保持当前版本继续运行"]
    D -->|点击立即更新| F["下载官方 Release 源码包"]
    F --> G["解压并校验核心文件完整性"]
    G --> H["替换至用户数据目录 core/"]
    H --> I["重启 Python 代理子进程"]
    I --> J["提示：内核已成功更新至最新版"]
```

### 跨平台更新处理：
- **macOS**：内核运行在用户目录（`~/Library/Application Support/BuddyApiHub/core/`），避免 `/Applications/` 目录的权限与签名问题；
- **Windows**：退出旧进程后增加重命名与重试机制，避免 Windows 系统文件占用（`EBUSY`）导致替换失败；
- **Linux**：适配用户配置目录（`~/.config/BuddyApiHub/core/`），兼容 AppImage 与 deb 运行环境。

---

## 📥 快速下载与安装

前往 [Releases 页面](https://github.com/scott20201225/BuddyApiHub/releases) 下载适合你操作系统的安装包。本软件支持 **3 大主流操作系统平台（macOS、Windows、Linux）**，针对不同芯片架构分别适配：

| 操作系统平台 | 芯片架构 | 安装包格式 | 适用设备说明 |
| :--- | :--- | :--- | :--- |
| **macOS** | **Apple Silicon (`arm64`)** | `.dmg` / `.zip` | 适用于 M1 / M2 / M3 / M4 等芯片 Mac |
| **macOS** | **Intel (`x64`)** | `.dmg` / `.zip` | 适用于 Intel 处理器的 Mac |
| **Windows** | **64 位 (`x64`)** | `.exe` (安装包) / `.zip` | 适用于主流 Windows 10/11 x64 PC |
| **Windows** | **ARM64 (`arm64`)** | `.exe` (安装包) / `.zip` | 适用于高通骁龙等 Windows on ARM 设备 |
| **Linux** | **x86_64 (`x64`)** | `.AppImage` / `.deb` | 适用于 Ubuntu/Debian/Fedora 等 x64 系统 |
| **Linux** | **AArch64 (`arm64`)** | `.AppImage` / `.tar.gz` | 适用于树莓派、Linux ARM 架构系统 |

### 🍎 macOS 安装与“软件已损坏”解决说明

由于 macOS 版本采用自签名（未购买付费 Apple 开发者证书），首次启动时 macOS Gatekeeper 可能会拦截并提示 **“BuddyApiHub 已损坏，无法打开。你应该将它移到废纸篓”** 或 **“来自未知的开发者”**。

可通过终端命令解除隔离属性：

```bash
sudo xattr -r -d com.apple.quarantine /Applications/BuddyApiHub.app
```
按回车输入电脑密码即可正常打开。

---

## 🛠️ 本地开发与调试

### 前置要求
- **Node.js** >= 18
- **Python** >= 3.9

### 运行步骤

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
# 构建当前系统对应的安装包
npm run build

# 构建 macOS 平台 (Apple Silicon / Intel)
npm run build:mac:arm64
npm run build:mac:x64

# 构建 Windows 平台 (x64 / ARM64)
npm run build:win:x64
npm run build:win:arm64

# 构建 Linux 平台 (x64 / ARM64)
npm run build:linux:x64
npm run build:linux:arm64
```

打包生成的文件保存在 `dist/` 目录下。

---

## 📄 开源许可证

本项目基于 [MIT 许可证](LICENSE) 开源。  
底层网关核心来自 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub)。
