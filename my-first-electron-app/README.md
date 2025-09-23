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


第五步：本项目当前实现与运行方式（结合本次会话）

1) 项目结构（关键文件）

```text
my-first-electron-app/
  ├─ main.js          # 主进程：启用 preload、contextIsolation、sandbox
  ├─ preload.js       # 只暴露必要 API（示例：ping）
  ├─ index.html       # 渲染层：按设计稿搭建结构
  ├─ styles.css       # 渲染层样式：Hero、Features、How-to、Footer
  ├─ renderer.js      # 渲染层交互脚本（轻量示例）
  ├─ package.json     # 脚本与打包配置
```

2) 启动应用

```bash
# 推荐：确保不带 ELECTRON_RUN_AS_NODE 变量启动
cd my-first-electron-app
env -u ELECTRON_RUN_AS_NODE npm run start

# 或直接调用项目内 electron 可执行文件
env -u ELECTRON_RUN_AS_NODE ./node_modules/.bin/electron .
```

如果看到 `TypeError: Cannot read properties of undefined (reading 'whenReady')`，基本是因为环境变量 `ELECTRON_RUN_AS_NODE=1` 导致 Electron 以 Node 模式运行。去掉该变量即可。

3) Electron 安全与配置要点

- `main.js` 中的 `webPreferences`：
  - `preload` 指向 `preload.js`
  - `contextIsolation: true`
  - `nodeIntegration: false`
  - `sandbox: true`
- `index.html` 中设置 CSP：限制脚本/样式/图片/字体来源

4) UI 实现现状（已完成）

- 顶部导航（品牌与导航项）
- Hero：标题 40px、副标题、圆角输入容器（阴影）、主按钮
- Features 栅格：4 列卡片，含标题/描述与淡色图标块
- How-to：3 步骤说明卡片
- Footer：链接区与版权行

5) 待继续完善

- 字体接入与字重：Oswald / Inter（当前使用系统字体兜底）
- 个别色值/间距/阴影与设计进行像素级微调
- 设计中的图片资源（IMAGE 节点）导出与嵌入


第六步：与 Figma 设计联动

1) 设计链接（作为实现依据，来自对话记录）

- `o6hmChiiR4VXxEMxb3wX5A` 文件节点 1:2（用于布局/文案/配色参考）
  - [Figma 设计](https://www.figma.com/design/o6hmChiiR4VXxEMxb3wX5A/Untitled?node-id=1-2&t=fmO5UuE2ueJSws7N-1)

2) 403 无权限的处理

- 浏览器可查看 ≠ 接口可读。若通过 API 读取节点/样式/切图返回 403：
  - 在 Figma 右上角 Share 设置为 “Anyone with the link → Can view”；或将有权限的账号加入为可查看成员
  - 若需通过 API 拉取，请使用对应账号的 Personal Access Token，且该账号对目标文件有查看权限

3) 在 Cursor 中使用 Figma MCP Server 的提示与修复

- 警告：Some tools have naming issues and may be filtered out（服务器名 + 工具名合并长度 > 60）
- 解决：缩短 MCP Server 的 ID 名称（例如将 `Figma MCP Server` 改为 `fig`），即可避免过滤超长工具名

示例（本地 `mcp.json` 或设置面板等效）：

```json
{
  "mcpServers": {
    "fig": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-figma"],
      "env": { "FIGMA_PERSONAL_ACCESS_TOKEN": "<你的令牌>" }
    }
  }
}
```


第七步：打包

`package.json` 已配置 `electron-builder`：

```json
{
  "scripts": {
    "start": "electron .",
    "pack": "electron-builder --dir",
    "dist": "electron-builder --mac",
    "dist:all": "electron-builder --mac"
  }
}
```

在 macOS 下执行：

```bash
npm run pack   # 生成未签名的目录包
npm run dist   # 生成 macOS 安装包 (dmg)
```


第八步：常见问题排查

- Electron 以 Node 模式启动：`ELECTRON_RUN_AS_NODE=1` → 取消该变量再启动
- 控制台出现 `TSM AdjustCapsLockLED...` / `IMKCFRunLoopWakeUpReliable`：macOS 文本输入法相关日志，可忽略
- 设计无法程序化读取：确认 Figma 文件分享设置/令牌权限


参考链接（本次会话涉及）：

- Figma 设计（实现依据）：
  - https://www.figma.com/design/o6hmChiiR4VXxEMxb3wX5A/Untitled?node-id=1-2&t=fmO5UuE2ueJSws7N-1
