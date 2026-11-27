# kikock OS — macOS Portfolio

基于 **React 19 + TypeScript + Vite 7 + Tailwind CSS v4 + Zustand** 构建的交互式 macOS 桌面风格个人作品集与工具台。支持开机引导动画、液态玻璃（Liquid Glass）视觉材质、多窗口拖拽与边缘吸附平铺、中英文实时切换、共创白板、zsh 交互式终端、Safari 内嵌浏览、移动端 iOS 主屏自适应，以及一键部署至本地 NAS Web 服务。

<p align="center">
  <img
    src="docs/screenshot.webp"
    alt="桌面端界面：顶部菜单栏、kikock 桌面标识、访达项目窗口与程序坞。"
    width="67%"
    align="top"
  />
  <img
    src="docs/screenshot-mobile.webp"
    alt="移动端界面：iOS 风格主屏幕、应用图标网格、搜索栏与底部程序坞。"
    width="21%"
    align="top"
  />
</p>

<p align="center">
  <img
    src="docs/screenshot-safari.webp"
    alt="桌面端 Safari 浏览器：起始页个人收藏与技术动态卡片。"
    width="67%"
  />
</p>

## 核心特性

### 桌面端体验（macOS 风格）

* **品牌与多语言支持（简体中文 / English）**：
  * 内置轻量级类型安全 i18n 引擎（`src/i18n/`），支持浏览器语言自动识别与 `localStorage` 持久化。
  * 顶部菜单栏右侧提供 `中 / EN` 一键切换，**系统设置 → 语言与地区** 与移动端设置同步联动。
  * 全量覆盖顶部菜单栏（[AppMenus.tsx](src/components/AppMenus.tsx)）、控制中心、通知中心、访达（Finder）、图库、Safari、关于本机、联系我、窗口绿灯平铺菜单（铺满屏幕 / 左半屏 / 右半屏）及终端命令输出。
* **共创白板（Whiteboard）**：
  * 高清 `devicePixelRatio` 自适应 HTML5 Canvas 绘板（[Whiteboard.tsx](src/windows/Whiteboard.tsx)），支持鼠标与触控屏。
  * 内置 **画笔 / 荧光笔 / 橡皮擦**、6 种颜色预设、3 档线宽、最多 30 步撤销、一键清空与导出 `kikock-whiteboard.png`。
* **交互式终端（Terminal）**：
  * `kikock@os ~ %` zsh 风格终端（[Terminal.tsx](src/windows/Terminal.tsx)、[terminal.ts](src/utils/terminal.ts)），支持历史命令上下翻页，以及 `help`、`ls`、`open <app>`（含 `open whiteboard`）、`stack`、`neofetch`、`whoami`、`date`、`echo`、`clear`、`exit` 等中英文双语指令。
* **访达（Finder）与项目展示**：
  * 支持图标、列表、分栏三种视图模式、快捷键（空格快速查看 Quick Look、方向键导航）、废纸篓与文件夹个性化着色/徽章。
  * 内置 4 个开源项目：`repo-rover`、`mise-manager`、`face-access`、`antigravity-slash-helper`。
* **Safari 浏览器**：
  * 起始页集成 **Bilibili**、**Google**、**X**、**Gemini**、**ChatGPT**、**Claude**、**Hugging Face** 与 **kikock 官网**（`https://home.34462958.xyz`）快捷访问及技术动态卡片；支持地址栏输入跳转、前进/后退/刷新与历史记录。
* **系统控制与个性化**：
  * **控制中心 & 通知中心**：Wi-Fi、蓝牙、隔空投送（AirDrop）、专注模式（开启后自动静音通知中心）、亮度/音量滑块与音频输出切换。
  * **外观与液态玻璃**：支持浅色 / 深色 / 自动外观、8 种强调色、4 种图标样式（默认 / 深色 / 清透 / 着色）、液态玻璃透明滑块、降低透明度无障碍选项，以及内置壁纸与本地图片上传。
  * **窗口管理与调度中心**：窗口拖拽、四角缩放、最小化飞入程序坞、边缘吸附分屏（左半屏 / 右半屏 / 铺满屏幕）、`F3` 调度中心与 `⌘K` / `⌘Space` 聚焦搜索（Spotlight）。

### 移动端自适应（iOS 风格）

* 视口宽度小于 `768px` 时自动挂载 `MobileShell`（按需懒加载，不加载桌面端 GSAP Draggable 代码）。
* 提供 iOS 主屏幕、大标题滚动折叠导航栏、下拉控制中心、搜索面板与分组设置卡片。

---

## 技术栈

* **前端框架**：React 19 + TypeScript + Vite 7
* **样式体系**：Tailwind CSS v4 + 自定义 Liquid Glass 设计令牌
* **状态管理**：Zustand 5 + Immer + `persist` 持久化（`localStorage` / `sessionStorage`）
* **动效与交互**：GSAP + `@gsap/react`（支持 `prefers-reduced-motion` 无障碍降级）
* **图标与工具**：Lucide React、Dayjs（含中文语言包）、`react-pdf`（按需拆包加载）

---

## 快速开始

环境要求：Node.js 20.19+ 或 22.12+，以及 npm。

```bash
# 安装依赖
npm install

# 启动本地开发服务器 (http://localhost:5173)
npm run dev

# TypeScript 类型检查
npm run typecheck

# ESLint 代码检查
npm run lint

# 构建生产版本（自动先执行类型检查）
npm run build

# 本地预览生产构建
npm run preview
```

---

## 部署到 NAS（`\\192.168.66.66\web`）

项目已内置 Windows 一键构建与镜像部署脚本（遵循 UTF-8 BOM 与纯 ASCII 跳板规范）：

* **双击部署**：直接双击项目根目录的 [deploy-nas.bat](deploy-nas.bat)
* **命令行部署**：
  ```bash
  npm run deploy:nas
  ```
* **高级参数**（通过 [scripts/deploy-nas.ps1](scripts/deploy-nas.ps1)）：
  ```powershell
  # 预演模式（仅检查构建与文件对比，不实际写入 NAS）
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-nas.ps1 -DryRun

  # 部署到指定子目录（例如 \\192.168.66.66\web\portfolio）
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-nas.ps1 -SubDir portfolio

  # 跳过构建，直接同步现有 dist/
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-nas.ps1 -SkipBuild
  ```

部署脚本会自动校验 NAS 共享路径连通性、执行 `tsc -b` 与 `vite build`，并使用 `robocopy /MIR` 将 `dist/` 镜像同步至目标目录（自动清理过期 Hash 文件），最后校验 `index.html` 完整性。

---

## 部署到 Cloudflare Pages

项目为纯静态 Vite SPA（构建产物约 5.95 MB，单文件均小于 1 MB），已内置 [public/_headers](public/_headers) 缓存与安全响应头规则，支持以下两种方式免费部署至 Cloudflare Pages（全球 CDN + 自动 HTTPS）：

### 方式一：本地一键直推（Wrangler CLI，推荐）

1. **双击或命令行发布**：
   * 直接双击项目根目录的 [deploy-cf.bat](deploy-cf.bat)
   * 或在终端执行：
     ```bash
     npm run deploy:cf
     ```
2. **首次授权**：脚本会自动检测 `npx wrangler whoami`，若未登录将自动弹出浏览器完成 Cloudflare OAuth 授权，随后自动执行 `tsc -b`、`vite build` 并发布至 `https://kikock-portfolio.pages.dev`。
3. **高级参数**（通过 [scripts/deploy-cf.ps1](scripts/deploy-cf.ps1)）：
   ```powershell
   # 自定义 Cloudflare Pages 项目名称或目标分支
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-cf.ps1 -ProjectName kikock-portfolio -Branch main

   # 跳过本地构建，直接发布现有 dist/
   powershell -NoProfile -ExecutionPolicy Bypass -File scripts/deploy-cf.ps1 -SkipBuild
   ```

### 方式二：连接 GitHub 仓库自动构建（CI/CD）

1. 将本地代码推送至 GitHub 仓库（如 `kikock/kikock-portfolio`）：
   ```bash
   git remote add origin https://github.com/kikock/kikock-portfolio.git
   git push -u origin main
   ```
2. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**，选择对应 GitHub 仓库。
3. 填写构建配置并点击 **Save and Deploy**：
   * **Framework preset**：`Vite`（或 `None`）
   * **Build command**：`npm run build`
   * **Build output directory**：`dist`
   * **Node.js 版本**（如需指定）：在环境变量中添加 `NODE_VERSION = 22`
4. 部署完成后，可在项目 **Custom domains** 中绑定自定义域名，Cloudflare 会自动签发并续期 SSL 证书。

> [!NOTE]
> `public/_headers` 会自动随构建复制到 `dist/_headers`，为 `/assets/*` 启用长期不可变缓存（`immutable`），并为 `*.html`、`*.pdf` 与 `sw.js` 禁用缓存，确保每次更新即时生效。

---

## 项目目录结构

```text
src/
  i18n/           # 类型安全多语言引擎（types.ts, index.ts, locales/en.ts, locales/zh-CN.ts）
  components/     # 顶部菜单栏、AppMenus、Dock、控制中心、通知中心、聚焦搜索、窗口控制等
  windows/        # 访达、Safari、终端、共创白板、联系我、图库、设置、关于本机、简历等
  hoc/            # WindowWrapper：窗口拖拽、缩放、吸附分屏、最小化动效
  mobile/         # 移动端 iOS 主屏幕与独立应用视图
  store/          # Zustand 状态仓库（system, window, location, browser, layout, snap 等）
  constants/      # 应用配置、导航、社交链接、项目列表、菜单定义
  utils/          # 终端命令引擎、路由解析、壁纸亮度采样、剪贴板等
public/
  _headers        # Cloudflare Pages 静态缓存与安全响应头配置
scripts/
  deploy-cf.ps1   # Cloudflare Pages 一键构建与 Wrangler 发布脚本
  deploy-nas.ps1  # NAS 一键构建与 robocopy 镜像部署脚本
  screenshots.mjs # 自动化截图生成脚本
  seo-plugin.ts   # 构建期 SEO 结构化数据与 sitemap 生成插件
docs/             # README 预览截图（screenshot.webp, screenshot-safari.webp, screenshot-mobile.webp）
deploy-cf.bat     # Cloudflare Pages 一键部署双击启动跳板（纯 7-bit ASCII）
deploy-nas.bat    # NAS 一键部署双击启动跳板（纯 7-bit ASCII）
```
