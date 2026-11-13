# BuddyApiHub 🚀

> **WorkBuddy & CodeArts Multi-Protocol AI Gateway Desktop Client (macOS, Windows & Linux)**  
> 基于上游 GitHub 官方仓库 [ardeyouxipianyi/workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 构建的原生多协议跨平台桌面客户端：免去手动终端命令与 Docker 部署，开箱即用，托盘常驻，为所有 AI 客户端提供即开即用的标准多协议接口（兼容 OpenAI Chat Completions、OpenAI Responses、Anthropic Claude Messages 及图像/视频多模态接口）。

<p align="center">
  <img src="assets/icon.png" width="128" height="128" alt="BuddyApiHub Logo">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Platform-macOS%20%7C%20Windows%20%7C%20Linux-blue?style=flat-square" alt="Platform">
  <img src="https://img.shields.io/badge/Electron-45.x-47848F?style=flat-square" alt="Electron">
  <img src="https://img.shields.io/badge/Protocols-OpenAI%20%7C%20Claude%20%7C%20Responses%20%7C%20Media-orange?style=flat-square" alt="Protocols">
  <img src="https://img.shields.io/badge/Upstream%20Sync-Every%2030%20Mins-brightgreen?style=flat-square" alt="Upstream Sync">
  <img src="https://img.shields.io/badge/License-MIT-green.svg?style=flat-square" alt="License">
</p>

---

> ### ⚠️ 免责声明 (Disclaimer)
> 本项目仅用于协议学习与个人开发测试，不提供任何商业服务或可用性担保。因使用非官方客户端产生的账号风控、限制或封禁由使用者自行承担，请优先使用官方客户端。  
> *(This project is intended solely for protocol study and personal development/testing, without any commercial service or availability warranty. Any account risk control, restriction, or ban resulting from using unofficial clients is entirely the user's responsibility. Please prioritize using official clients.)*

---

## 🌟 为什么做 BuddyApiHub？

原本的 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 是一款极其优秀的网关核心，不仅能将 WorkBuddy（国际版/国内版）与 CodeArts 转化为多种标准接口，但在日常使用时：
- 每次都要打开终端手动运行 `.bat` 或 `.sh` 脚本；
- 终端黑窗口不能关闭，一关代理服务就中断；
- 每次都要手动打开浏览器输入 `http://127.0.0.1:8788/`；
- **官方一旦更新了模型映射或修复了限流 Bug，普通用户不会用 Git 或命令行，必须苦等客户端作者重新打包发布新版本**。

**BuddyApiHub 将核心网关封装为完整的跨平台原生应用，并彻底攻克了上述痛点**：

1. **双击即启**：像使用普通桌面软件一样双击图标即启动，内嵌独立便携 Python 3.11 环境，无需预装任何运行库；
2. **托盘常驻 & 无痕后台**：关闭窗口时自动最小化到系统托盘，**macOS Dock 栏与 Windows 任务栏彻底隐藏无残留**，安安静静在系统状态栏常驻；
3. **🌐 全面支持多种大模型协议（不仅是单一 OpenAI 格式）**：
   - **OpenAI Chat Completions 协议**（`/v1/chat/completions`）：完美兼容 NextChat、Cherry Studio、Chatbox、LobeChat、Cursor 等各类工具；
   - **OpenAI Responses API 协议**（`/v1/responses`）：原生适配 OpenAI Codex CLI 命令行工具；
   - **Anthropic Claude Messages 协议**（`/v1/messages`）：支持 Claude Code 命令行编程工具原生调用；
   - **多模态图像与视频生成接口**（`/v1/images/generations`、`/v1/videos`）：支持图像生成、编辑与视频任务生成；
4. **🤖 每 30 分钟自动化全平台同步发布**：配置了 GitHub Actions 自动化流水线，**每 30 分钟自动巡检上游官方 Release**，一旦官方发布新版本，云端全自动拉取最新源码并完成全平台 6 大架构的自动构建与自动发布；
5. **🚀 零摩擦“内核原地热更新”（双重保障）**：已安装的客户端开机自动检查或托盘一键热更新，2 秒内自动拉取官方源码原地热更，免去重新下载 DMG/EXE 的繁琐；
6. **跨平台全覆盖**：完美支持 **macOS（Intel + Apple Silicon）**、**Windows（x64 + ARM64）**、**Linux（x64 + ARM64）**。

---

## ⏱️ 每 30 分钟官方 Release 自动化同步机制 (30-Minute Upstream Auto-Sync)

为了彻底解决二次封装开源项目“上游更新慢半拍”的痛点，BuddyApiHub 在 GitHub CI/CD 上部署了无人值守的自动化巡检系统：

```mermaid
flowchart TD
    A["⏰ GitHub 定时器 (每 30 分钟自动运行)"] --> B["🔍 探知官方最新 Release (ardeyouxipianyi/workbuddy2api-hub)"]
    B --> C{"是否检测到官方发布新版本？"}
    C -- "否 (无新版)" --> D["5 秒内静默退出，零资源浪费"]
    C -- "是 (如检测到 v2.1.3)" --> E["自动拉取官方最新发布源码并同步到工程"]
    E --> F["自动同步内核版本号并递增客户端补丁版本"]
    F --> G["自动向仓库提交代码并打上对应 Git Tag"]
    G --> H["🚀 触发 6 大架构虚拟机并发构建各平台安装包"]
    H --> I["📦 自动生成 SHA256SUMS.txt 并发布到 GitHub Releases"]
```

* **高频巡检**：每 30 分钟自动检测一次，保障发布页面的安装包始终紧跟官方源头；
* **双重更新保障**：
  * **全新下载用户**：在 GitHub Releases 永远能下载到内置官方最新内核的完整安装包；
  * **已安装在用用户**：可通过客户端托盘菜单点击「检查内核更新」，2 秒秒级原地拉取热更新，无需重新安装。

---

## 📥 快速下载与安装

前往 [Releases 页面](https://github.com/scott20201225/BuddyApiHub/releases) 下载适合你操作系统的安装包。本软件支持 **3 大主流操作系统平台（macOS、Windows、Linux）**，针对不同芯片架构分别适配。安装包内已**内嵌便携独立 Python 3.11**，无需在电脑上预装 Python 或 Node.js，真正开箱即用：

| 操作系统平台 | 芯片架构 | 推荐下载文件 | 适用设备说明 |
| :--- | :--- | :--- | :--- |
| **Windows** | **64 位 (`x64`)** | `BuddyApiHub-*-win-x64-setup.exe` / `.zip` | 主流 Windows 10/11 x64 PC（Intel / AMD） |
| **Windows** | **ARM64 (`arm64`)** | `BuddyApiHub-*-win-arm64-setup.exe` / `.zip` | 高通骁龙等 Windows on ARM 设备 |
| **macOS** | **Apple Silicon (`arm64`)** | `BuddyApiHub-*-mac-arm64.dmg` / `.zip` | M1 / M2 / M3 / M4 芯片 Mac |
| **macOS** | **Intel (`x64`)** | `BuddyApiHub-*-mac-x64.dmg` / `.zip` | Intel 处理器 Mac |
| **Linux** | **x86_64 (`x64`)** | `BuddyApiHub-*-linux-x86_64.AppImage` / `.deb` | 主流 x64 Linux 发行版（Ubuntu/Debian等） |
| **Linux** | **AArch64 (`arm64`)** | `BuddyApiHub-*-linux-arm64.AppImage` / `.tar.gz` | 树莓派、ARM 架构 Linux 设备 |

### 🍎 macOS 安装与“软件已损坏”解决说明

由于 macOS 版本采用自签名（未申请付费 Apple 开发者证书），首次启动时 macOS Gatekeeper 可能会拦截并提示 **“BuddyApiHub 已损坏，无法打开。你应该将它移到废纸篓”** 或 **“来自未知的开发者”**。

这属于 macOS 对第三方开源无证书应用的通用机制，软件完全安全。请按以下方法一键解除：

1. 打开 macOS **终端**（Terminal）；
2. 运行以下命令：
   ```bash
   sudo xattr -r -d com.apple.quarantine /Applications/BuddyApiHub.app
   ```
3. 按回车并输入 Mac 开机密码即可（输入时不显示字符，输完直接回车）；
4. 重新点击启动 `/Applications/BuddyApiHub.app` 即可正常使用！

> 💡 **提示**：若未将软件拖入系统的 `应用程序`（Applications）文件夹，在终端中输入 `sudo xattr -r -d com.apple.quarantine `（注意最后保留一个空格），然后直接将 `BuddyApiHub.app` 图标拖拽进终端窗口后回车即可。

---

## ℹ️ 关于本客户端 (About BuddyApiHub)

### 中文说明 (Chinese)
* **定位与归属**：本软件是基于上游 GitHub 官方仓库 [ardeyouxipianyi/workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 构建的跨平台多协议大模型网关原生桌面客户端。
* **多协议接口支持**：不仅支持标准 OpenAI Chat Completions 协议，还全面支持 OpenAI Responses（Codex CLI）、Anthropic Claude Messages（Claude Code）以及多模态图像/视频生成等多种主流 API 协议格式。
* **自动化跟进机制**：本项目配置了 GitHub Actions 自动化巡检定时任务，**每 30 分钟自动与上游官方仓库比对同步**。一旦官方发布新 Release，机器人将在几分钟内自动拉取官方最新发布代码，完成全平台（macOS / Windows / Linux 各架构）自动化构建并发布最新客户端安装包。
* **双重更新架构**：不仅支持通过 GitHub 下载最新 Release 安装包，在桌面客户端托盘菜单中还内置了原子级热更新机制，无需重装即可 2 秒原地拉取官方最新内核热生效。
* **免责声明**：本项目仅用于协议学习与个人开发测试，不提供任何商业服务或可用性担保。因使用非官方客户端产生的账号风控、限制或封禁由使用者自行承担，请优先使用官方客户端。
* **致谢**：衷心感谢官方上游项目 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) 作者及社区的卓越贡献！

### English Description
* **Project Nature**: BuddyApiHub is a cross-platform multi-protocol AI gateway desktop client built on top of the upstream official GitHub repository: [ardeyouxipianyi/workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub).
* **Multi-Protocol API Support**: Converts WorkBuddy & CodeArts into multiple standard AI protocols—not just OpenAI Chat Completions, but also OpenAI Responses (for Codex CLI), Anthropic Claude Messages (for Claude Code), and Multimodal Image/Video Generation APIs.
* **30-Minute Upstream Auto-Sync**: This repository runs a dedicated GitHub Actions workflow that **automatically monitors the upstream official repository every 30 minutes**. Whenever upstream publishes a new Release, the CI bot automatically pulls the latest source code, updates versions, and builds & publishes new installers for all 6 target architectures across macOS, Windows, and Linux.
* **Dual-Track Updates**: Besides downloading fresh installers from GitHub Releases, the desktop client features an in-place atomic hot-updater. Users can update the Python gateway core in 2 seconds directly from the system tray menu without reinstalling.
* **Disclaimer**: This project is intended solely for protocol study and personal development/testing, without any commercial service or availability warranty. Any account risk control, restriction, or ban resulting from using unofficial clients is entirely the user's responsibility. Please prioritize using official clients.
* **Acknowledgments**: Special thanks to the author and contributors of [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub) for their outstanding work.

---

## 🛠️ 本地开发与调试

### 前置要求
- **Node.js** >= 18
- **Python** >= 3.9（网关核心基于 Python 标准库，无须额外 pip 依赖）

### 运行步骤

```bash
# 1. 克隆代码仓库
git clone https://github.com/scott20201225/BuddyApiHub.git
cd BuddyApiHub

# 2. 安装依赖
npm install

# 3. 启动开发模式（自动启动后台并弹出桌面应用）
npm start
```

---

> 📦 各平台的打包构建与 CI/CD 自动发布详细说明已独立归档至 [BUILD.md](docs/BUILD.md)。

---

## 📄 开源许可证

本项目基于 [MIT 许可证](LICENSE) 开源。  
上游核心网关项目归属：[ardeyouxipianyi/workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub)。
