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

原本的 `workbuddy2api-hub` 是一款极其优秀的网关核心，但日常使用时：
- 每次都要打开终端手动运行 `.bat` 或 `.sh` 脚本；
- 终端黑窗口不能关闭，一关代理服务就中断；
- 每次都要手动打开浏览器输入 `http://127.0.0.1:8788/`；
- **官方一旦更新了模型映射或修复了限流 Bug，普通用户不会用 Git 或命令行，必须等待客户端作者重新打包发布新版本，苦不堪言**。

**BuddyApiHub 将核心网关封装为完整的跨平台原生应用，并彻底攻克了上述痛点**：

1. **双击即启**：像使用微信、网易云一样双击图标即启动，自动在后台拉起 Python 网关引擎；
2. **托盘常驻 & 无痕后台**：关闭窗口时自动最小化到系统托盘，**macOS Dock 栏与 Windows 任务栏彻底隐藏无残留**，安安静静在系统状态栏常驻；
3. **🚀 独创零摩擦“内核热更新”（核心特性）**：客户端直接直连官方源头仓库 `ardeyouxipianyi/workbuddy2api-hub`。官方更新新模型或修复 Bug 时，**客户端开机自动检查或托盘一键热更新，2 秒内自动拉取官方源码原地热更，彻底免去等待客户端作者打包、免去重新下载 DMG/EXE 的困扰！**
4. **数据绝对安全隔离**：账号凭证（`accounts/`）与使用量统计独立存储在系统用户数据目录（`userData`）中，**无论内核怎么热更新或覆盖安装，登录态与 API Key 100% 毫发无损**；
5. **高清矢量视网膜图标**：托盘与菜单栏全部采用纯矢量 SVG 动态渲染，支持 macOS 亮色/暗色自适应与选中自动反白，粗细与中文系统文字严格对齐；
6. **跨平台全覆盖**：完美支持 **macOS（Intel + Apple Silicon）**、**Windows（安装版 + 绿色便携版）**、**Linux（AppImage + deb）**。

---

## 🔄 核心热更新原理与跨平台流程

为了解决开源二次封装客户端“上游更新慢半拍”的通病，BuddyApiHub 在架构上实现了 **“桌面外壳与内核 100% 物理隔离”**：

```mermaid
flowchart TD
    A["桌面应用启动 (自动巡检) / 托盘菜单「检查内核更新」"] --> B["后台静默比对官方 GitHub 最新 Release Tag"]
    B -->|已是最新| C["完全静默 (手动点击时提示：已是最新版本)"]
    B -->|发现官方新版如 v2.1.2| D["弹出原生确认弹窗：发现官方内核新版本"]
    D -->|点击稍后提醒| E["保持当前稳定版本运行，绝不强制打扰"]
    D -->|用户点击「立即热更新」| F["下载官方完整 Release 代码包 (仅 ~2MB)"]
    F --> G["解压至临时暂存区，严格校验 wb_proxy.py 完整性"]
    G --> H["跨平台原子级替换至用户数据目录 core/"]
    H --> I["毫秒级优雅重启 Python 网关子进程"]
    I --> J["系统弹出成功通知：🎉 内核已成功热升级至最新版！"]
```

### 跨平台热更新处理机制（macOS / Windows / Linux）：
- **macOS**：运行内核放在用户目录 `~/Library/Application Support/BuddyApiHub/core/`，彻底避开 `/Applications/` 目录的只读权限限制与签名破坏风险。
- **Windows**：Windows 系统对正在运行的 Python 进程文件有严格的文件锁定（`EBUSY` / `EPERM`）。客户端通过 `taskkill` 杀掉旧子进程后，内置了**多重退避文件重命名与重试保护**（`safeSwapCoreDirs`），确保在释放句柄后瞬间完成原子替换，失败自动回滚备份。
- **Linux**：适配 `~/.config/BuddyApiHub/core/`，天然兼容 AppImage 与 deb 运行沙箱，无需 root 提权。

---

## 📥 快速下载与安装

前往 [Releases 页面](https://github.com/scott20201225/BuddyApiHub/releases) 下载适合你操作系统的安装包。本软件支持 **3 大主流操作系统平台（macOS、Windows、Linux）**，针对不同芯片架构分别适配。安装包内已**内嵌便携独立 Python 3.11**，无需在电脑上预装 Python 或 Node.js，真正开箱即用：

| 操作系统平台 | 芯片架构 | 安装包格式 | 适用设备说明 |
| :--- | :--- | :--- | :--- |
| **macOS** | **Apple Silicon (`arm64`)** | `.dmg` / `.zip` | 适用于 M1 / M2 / M3 / M4 等芯片 Mac |
| **macOS** | **Intel (`x64`)** | `.dmg` / `.zip` | 适用于 Intel 处理器的 Mac |
| **Windows** | **64 位 (`x64`)** | `.exe` (安装包) / `.zip` | 适用于主流 Windows 10/11 x64 PC |
| **Windows** | **ARM64 (`arm64`)** | `.exe` (安装包) / `.zip` | 适用于骁龙等 Windows on ARM 设备 |
| **Linux** | **x86_64 (`x64`)** | `.AppImage` / `.deb` | 适用于 Ubuntu/Debian/Fedora 等 x64 系统 |
| **Linux** | **AArch64 (`arm64`)** | `.AppImage` / `.deb` | 适用于树莓派、Linux ARM 架构系统 |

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

## 📦 跨平台打包构建

本项目使用 `electron-builder` 进行各平台的标准化构建：

```bash
# 构建当前系统对应的安装包
npm run build

# 构建 macOS 平台 (生成 DMG 与 ZIP)
npm run build:mac
npm run build:mac:arm64 # 针对 Apple Silicon
npm run build:mac:x64   # 针对 Intel
npm run build:mac:universal # 通用双架构包

# 构建 Windows 平台 (生成 NSIS 安装包与 Portable 便携版)
npm run build:win
npm run build:win:portable

# 构建 Linux 平台 (生成 AppImage 与 deb)
npm run build:linux
```

打包生成的文件将保存在 `dist/` 目录下。

---

## 🤖 GitHub Actions CI/CD 多平台自动发版

本项目已配置完整的 GitHub Actions 持续集成流水线（`.github/workflows/release.yml`）：
- 每当向仓库推送版本标签（例如 `v1.0.0`）或在 GitHub 网页手动点击 **Run workflow**：
- 自动并行启动 3 台原生虚拟机（`macos-latest`、`windows-latest`、`ubuntu-latest`）；
- 自动编译输出全平台的生产安装包（`.dmg`, `.zip`, `.exe`, `.AppImage`, `.deb`）；
- 自动发布到 GitHub Releases 供全球用户下载。

---

## 📄 开源许可证

本项目基于 [MIT 许可证](LICENSE) 开源。  
底层网关协议来自 [workbuddy2api-hub](https://github.com/ardeyouxipianyi/workbuddy2api-hub)。
