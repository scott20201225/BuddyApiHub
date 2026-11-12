# BuddyApiHub 🚀

> **WorkBuddy to OpenAI API Gateway Desktop Client for macOS, Windows & Linux**  
> 一键跨平台桌面客户端：免去繁琐的手动命令与 Docker 部署，开箱即用，托盘常驻，为所有 AI 客户端提供即开即用的标准 OpenAI 格式接口。

<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="BuddyApiHub Logo">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-blue?style=flat-square" alt="Platform">
  <img src="https://img.shields.io/badge/Electron-45.x-47848F?style=flat-square" alt="Electron">
  <img src="https://img.shields.io/badge/API-OpenAI_Compatible-412991?style=flat-square" alt="OpenAI API">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=flat-square" alt="License">
</p>

---

## 🌟 为什么做 BuddyApiHub？

原本的 `workbuddy2api-hub` 是一款优秀的网关核心，但日常使用时：
- 每次都要打开终端运行 `.bat` 或 `.sh` 脚本；
- 终端窗口不能关，一关代理服务就断开；
- 需要手动打开浏览器访问 `http://127.0.0.1:8788/`；
- 多端切换与给普通用户分发使用门槛较高。

**BuddyApiHub 将核心网关封装为完整的桌面原生应用**：
1. **双击即启**：像使用微信、网易云一样双击图标即启动，自动在后台拉起网关引擎；
2. **托盘常驻**：关闭主窗口后自动最小化到系统托盘 / 菜单栏，后台持续为 Cursor、Claude Code、Codex、NextChat 等提供 API 接口；
3. **快捷交互**：托盘右键一键复制 API 地址（`http://127.0.0.1:8788/v1`）、一键打开控制台、一键重启服务、一键开机自启；
4. **跨平台全覆盖**：完美支持 **macOS（Intel + Apple Silicon）**、**Windows（安装版 + 绿色便携版）**、**Linux（AppImage + deb）**；
5. **升级平滑，数据持久**：账号与统计数据保存在系统级 `userData` 中，软件升级与重新安装绝不丢失凭证。

---

## 📥 快速下载与安装

前往 [Releases 页面](https://github.com/ScottChengMingFeng/BuddyApiHub/releases) 下载适合你操作系统的安装包：

| 操作系统 | 安装包格式 | 说明 |
| :--- | :--- | :--- |
| **macOS** | `.dmg` / `.zip` | 支持 Apple Silicon (M系列) 与 Intel 芯片 |
| **Windows** | `.exe` (NSIS 安装包 / 便携版) | 推荐 Windows 10/11 x64 |
| **Linux** | `.AppImage` / `.deb` | 适用于 Ubuntu、Debian、Fedora、Arch 等主流发行版 |

---

## 🛠️ 本地开发与调试

### 前置要求
- **Node.js** >= 18
- **Python** >= 3.9（网关核心基于 Python 标准库，无须额外 pip 依赖）

### 运行步骤

```bash
# 1. 克隆代码仓库
git clone https://github.com/ScottChengMingFeng/BuddyApiHub.git
cd BuddyApiHub

# 2. 安装依赖
npm install

# 3. 启动开发模式（自动启动后台并弹出桌面应用）
npm start
```

---

## 📦 跨平台打包构建

本项目使用 `electron-builder` 进行各平台的标准化构建：

```bash
# 构建当前系统对应的安装包
npm run build

# 构建 macOS 平台 (生成 DMG 与 ZIP)
npm run build:mac
npm run build:mac:arm64 # 针对 Apple Silicon
npm run build:mac:x64   # 针对 Intel

# 构建 Windows 平台 (生成 NSIS 安装包与 Portable 便携版)
npm run build:win
npm run build:win:portable

# 构建 Linux 平台 (生成 AppImage 与 deb)
npm run build:linux
```

打包生成的文件将保存在 `dist/` 目录下。

---

## 🔄 上游核心增量同步机制

为了保持与原项目 `workbuddy2api-hub` 的平滑同步，本项目保持架构完全解耦：
- `backend/` 存放原仓库的核心 Python 脚本与前端看板；
- 随时通过内置同步脚本将原仓库的增量更新拉取至本机：

```bash
# 自动同步本地邻近的 workbuddy2api-hub 仓库最新模块
npm run sync:upstream
```

---

## 📄 开源许可证

本项目基于 [MIT 许可证](LICENSE) 开源。
底层网关协议来自 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub)。
