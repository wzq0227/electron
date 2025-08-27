# electron
electron 仓库用于 学习使用 electron 框架开发macOS 端应用

electron 官方文档
https://www.electronjs.org/zh/docs/latest/tutorial/tutorial-first-app

第一步：环境准备 - 确保已安装 Node.js 和 npm

Electron 基于 Node.js，所以首先需要确保您的 Mac 上已经安装了 Node.js 和其包管理器 npm。

打开终端 (Terminal.app)。
检查是否已安装：在终端中运行以下命令：
bash
node -v
npm -v
如果未安装：您会看到 command not found。请访问 Node.js 官网 下载并安装 LTS（长期支持版）。安装程序会同时安装 node 和 npm。
第二步：创建项目并初始化

创建一个新的项目目录，并进入它：
bash
mkdir my-first-electron-app
cd my-first-electron-app
初始化一个新的 Node.js 项目。这会创建 package.json 文件来管理您的依赖和脚本。
bash
npm init -y
-y 参数会使用默认值快速生成 package.json，之后您可以再按需修改。
第三步：安装 Electron

在您的项目目录中，将 Electron 作为开发依赖（--save-dev）安装：

bash
npm install electron --save-dev
这个过程可能会花费一两分钟，因为它需要下载 Electron 的预构建二进制文件（包含 Chromium 和 Node.js）。

如果安装很慢：一次性快速加速（推荐）

无需修改全局配置，仅对当前一次安装生效：

```bash
cd my-first-electron-app
ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/" \
ELECTRON_BUILDER_BINARIES_MIRROR="https://npmmirror.com/mirrors/electron-builder-binaries/" \
npm --registry=https://registry.npmmirror.com --fetch-retry-maxtimeout=120000 install electron --save-dev
```

说明：
- 以上命令通过设置 Electron 与 electron-builder 的二进制镜像，加速下载。
- `--registry` 指定 npm 源为 `npmmirror`（原淘宝镜像）。
- `--fetch-retry-maxtimeout` 放宽超时，减少弱网下中断概率。
- 这些环境变量与参数仅影响本次命令，不会污染全局配置。

可选：持久化（避免每次设置）

如需长期使用镜像，可在 zsh 配置中添加环境变量，并设置 npm registry：

```bash
echo 'export ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"' >> ~/.zshrc
echo 'export ELECTRON_BUILDER_BINARIES_MIRROR="https://npmmirror.com/mirrors/electron-builder-binaries/"' >> ~/.zshrc
source ~/.zshrc
npm config set registry https://registry.npmmirror.com
```

提示：zsh 中带连字符的变量名（例如 `npm_config_...`）不能直接作为临时环境变量使用，建议改用 npm 的命令行参数形式（如上所示的 `--registry`、`--fetch-retry-maxtimeout`）。

第四步：创建应用的核心文件

一个最基本的 Electron 应用需要至少两个文件：

main.js - 应用的主进程脚本，是程序的入口。
index.html - 第一个窗口要加载的界面。
在项目根目录下创建它们：

1. 创建 main.js 文件：

这个文件控制了应用的生命周期并创建了原生窗口。

