# shuyuan.tw v2 — Week 1-4 開發規劃

> Target audience: Claude Code / AI coding assistant  
> Format: 技術規格 + 驗收標準 + 檔案結構  
> 主軋：Terminal-first 設計、Command Palette 為核心、建立 `/work` 案例頁架構

---

## 專案前置資訊

### 現有 Stack（需確認）
- Next.js（確認版本與是否 App Router）
- TypeScript
- Tailwind CSS
- 部署：Vercel
- Domain：shuyuan.tw

### 目標技術升級
- Next.js 15+ App Router（如果還是 Pages Router 要遷移）
- Tailwind CSS v4
- Motion（原 Framer Motion）用於動畫
- cmdk 用於 Command Palette
- next-themes 用於主題切換
- Geist Mono + Geist Sans 字體

### 設計原則
- Mobile-first，但 Command Palette 和彩蛋在 mobile 會降級
- 所有互動 transition 用 `cubic-bezier(0.16, 1, 0.3, 1)`，預設 120-160ms
- 顏色透過 CSS variables 管理，支援 dark/light theme
- 所有新元件放在 `components/`，以功能分資料夾

---

## Week 1：基礎架構 + Command Palette

### Goal
建立 v2 的技術基礎，上線 Command Palette（這是 v2 的靈魂功能）。

---

### Task 1.1：專案架構檢查與升級

**檢查項目：**
- [ ] 確認 Next.js 版本 >= 15
- [ ] 確認使用 App Router（若為 Pages Router 需討論遷移策略）
- [ ] 確認 Tailwind 版本（建議升到 v4）
- [ ] 安裝必要套件：
  ```
  pnpm add cmdk motion next-themes lucide-react
  pnpm add -D @types/node
  ```

**檔案結構建立：**
```
/app
  /(main)
    page.tsx              # 主頁
    layout.tsx            # 主要 layout
  /work
    page.tsx              # 作品列表
    [slug]/
      page.tsx            # 個別案例頁
  /play                   # week 3-4 再做
  /about                  # week 3-4 再做
  layout.tsx              # root layout
  globals.css
/components
  /ui                     # 基礎 UI 元件
  /terminal               # 終端機主題元件
  /command                # Command Palette 相關
  /sections               # 頁面區塊元件
/lib
  /utils.ts
  /commands.ts            # Command Palette 指令定義
/content
  /work                   # MDX 案例頁內容
/public
  /models                 # 3D 模型（week 3-4 開始用）
```

**驗收：**
- `pnpm dev` 可以跑起來，頁面顯示目前 shuyuan.tw 的主要內容
- Tailwind 可以用新版語法
- 以上資料夾結構建立完成

---

### Task 1.2：設計 Token 系統

建立統一的設計變數，之後所有元件都要用這些 token。

**檔案：`app/globals.css`**

```css
@layer base {
  :root {
    /* Colors - Terminal theme */
    --background: 0 0% 4%;          /* #0a0a0a */
    --foreground: 0 0% 98%;         /* #fafafa */
    --muted: 0 0% 45%;              /* #737373 */
    --muted-foreground: 0 0% 65%;   /* #a3a3a3 */
    --accent: 142 76% 48%;          /* 終端機綠 */
    --border: 0 0% 15%;             /* #262626 */
    --card: 0 0% 6%;                /* #0f0f0f */
    
    /* Typography */
    --font-mono: 'Geist Mono', 'JetBrains Mono', monospace;
    --font-sans: 'Geist', system-ui, sans-serif;
    
    /* Motion */
    --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
    --duration-fast: 120ms;
    --duration-base: 160ms;
    --duration-slow: 240ms;
    
    /* Spacing scale (mono-grid feel) */
    --space-unit: 4px;
  }
  
  [data-theme="light"] {
    --background: 0 0% 98%;
    --foreground: 0 0% 10%;
    --muted: 0 0% 50%;
    --border: 0 0% 88%;
    --card: 0 0% 100%;
  }
}
```

**驗收：**
- CSS variables 在 root 與 light theme 下都有定義
- Tailwind config 擴充使用這些 variables
- 建立 `<ThemeProvider>` 包裹 root layout

---

### Task 1.3：終端機風格基礎元件

建立一組 reusable 的 Terminal 風格元件，之後的所有頁面都會用。

**要建立的元件：**

1. **`<TerminalPrompt>`** — 顯示 `$ command` 的 prefix
   ```tsx
   <TerminalPrompt symbol="$">whoami</TerminalPrompt>
   ```

2. **`<TerminalCursor>`** — 閃爍游標
   ```tsx
   <TerminalCursor blink />
   ```

3. **`<TypeAnimation>`** — 打字機效果
   ```tsx
   <TypeAnimation text="shu/dev" speed={50} onComplete={...} />
   ```

4. **`<CommentDivider>`** — `// Overview` 這種分區線
   ```tsx
   <CommentDivider>Overview</CommentDivider>
   ```

5. **`<CodeBlock>`** — 程式碼或指令顯示
   ```tsx
   <CodeBlock language="bash">$ cat resume.pdf</CodeBlock>
   ```

**驗收：**
- 每個元件有 TypeScript types
- 每個元件在 Storybook 或單獨頁面可預覽（可選）
- 元件 Props 有 JSDoc 註解

---

### Task 1.4：Command Palette（本週重點）

**功能需求：**

- 觸發鍵：`⌘K` / `Ctrl+K` / backtick (`` ` ``)
- 輸入框有 `>` prefix（像 terminal）
- 支援模糊搜尋
- 分組顯示（Navigation、Actions、External Links、Easter Eggs）
- 支援鍵盤方向鍵導航、Enter 執行
- ESC 關閉
- Mobile：從底部 slide up

**檔案結構：**
```
/components/command
  CommandPalette.tsx      # 主元件
  CommandItem.tsx         # 單一指令項
  CommandGroup.tsx        # 指令分組
  useCommandPalette.ts    # 狀態管理 hook
/lib
  commands.ts             # 所有指令定義
```

**指令清單（`lib/commands.ts`）：**

```ts
export const commands = [
  // Navigation
  { id: 'home',     group: 'Navigation', label: 'cd /',              action: () => router.push('/') },
  { id: 'work',     group: 'Navigation', label: 'cd /work',          action: () => router.push('/work') },
  { id: 'resume',   group: 'Navigation', label: 'cat resume.pdf',    action: () => window.open('/resume.pdf') },
  
  // Actions
  { id: 'theme',    group: 'Actions',    label: 'theme toggle',      action: () => toggleTheme() },
  { id: 'copy-email', group: 'Actions',  label: 'copy email',        action: () => copyEmail() },
  
  // External
  { id: 'github',   group: 'External',   label: 'open github',       action: () => window.open('https://github.com/SHUSHU010829') },
  { id: 'linkedin', group: 'External',   label: 'open linkedin',     action: () => window.open('https://www.linkedin.com/in/shuyuanchuang') },
  { id: 'twitch',   group: 'External',   label: 'open twitch',       action: () => window.open('...') },
  
  // Hidden / Easter Eggs
  { id: 'sudo',     group: 'Easter',     label: 'sudo',              action: () => router.push('/sudo'), hidden: true },
  { id: 'help',     group: 'System',     label: 'help',              action: () => showHelp() },
]
```

**UI 細節：**
- 背景：半透明黑色 + backdrop-blur
- 輸入框高度：48px，字體 mono
- 每個指令項 hover 時有 subtle 背景色 + 左側出現 `>`
- 右側顯示快捷鍵（例：⌘ + 1）
- 打開時有 fade + scale(0.98 → 1) 動畫，160ms

**驗收標準：**
- [ ] ⌘K 能開啟 / ESC 能關閉
- [ ] Backtick 也能開啟（但要排除輸入框內的 backtick）
- [ ] 鍵盤方向鍵可導航
- [ ] Enter 執行指令
- [ ] 模糊搜尋可以運作（打 `wrk` 能搜到 `cd /work`）
- [ ] Mobile 從底部滑出（Vaul 或自訂 sheet）
- [ ] 全站每一頁都可使用（放在 root layout）

---

## Week 2：首頁升級

### Goal
把現有首頁改造成 v2 設計，保留現有識別但提升互動質感。

---

### Task 2.1：Hero 區升級

**保留：**
- `# $ shu/dev` 標題
- `$ cat resume.pdf_` 按鈕
- Social links

**新增：**

1. **打字動畫標題**
   - 首次載入：`shu/dev` 一個字一個字打出來，總時長 1.2 秒
   - 結尾光標持續閃爍
   - 點擊標題重新播放

2. **Subtle 背景效果**
   - 使用 SVG noise + dithered gradient
   - 整個背景非常淡，幾乎看不見
   - 實作：`<div className="fixed inset-0 -z-10 opacity-[0.015]"><NoisePattern /></div>`

3. **Command Palette 提示**
   - Hero 底部一個極小的 hint：`Press \` to open CLI`
   - 使用 `<kbd>` 語意化
   - 淡入延遲 2 秒出現，避免干擾第一印象

4. **即時時鐘保留**，但改為 mono font 對齊好

**檔案：`components/sections/Hero.tsx`**

**驗收：**
- [ ] 首次載入有打字動畫
- [ ] 點擊標題重播動畫
- [ ] 背景 noise 存在但極 subtle
- [ ] Mobile 排版正確
- [ ] CLI hint 2 秒後出現

---

### Task 2.2：Experience 區塊可展開

**現況：** 扁平列表，只有公司名 + 技術標籤

**新版：** 每一筆 Experience 前面加 `▸` 圖示，點擊展開 detail

**展開內容結構：**
```
▸ Relianz 友信創新                         09.2023 – now
  Frontend Engineer
  [tags]
  
  ├─ 點擊後展開 ─────────────────────────
  │
  │  $ cat relianz.md
  │
  │  負責公司主產品前端架構，與設計師雙角色打造
  │  設計系統，導入 Revolut 的 UI 架構到雙品牌產品。
  │  
  │  Key projects:
  │    • Design System (2024/06 - 2024/10)
  │    • Labor Payment System (2024/11 - now)
  │  
  │  → Read full case: /work/relianz
  │
  └──────────────────────────────────────
```

**技術細節：**
- 使用 `<details>` 或自訂 React state
- 展開動畫用 Motion 的 `animate-presence`
- 展開高度用 `auto` 配合 `height` animate
- ▸ 旋轉成 ▾ 用 rotate transform

**檔案：`components/sections/Experience.tsx` + `ExperienceItem.tsx`**

**驗收：**
- [ ] 點擊展開 / 收合流暢
- [ ] 支援鍵盤（Enter / Space）
- [ ] 展開的內容有連結到 `/work/[slug]`
- [ ] 同一時間可多個展開

---

### Task 2.3：Projects 區塊改為 `ls` 風格

**設計：**

```
// Projects
$ ls -la ./projects

drwxr-xr-x  vinyl-component        2025-11   [CSS]     Pure CSS vinyl record
drwxr-xr-x  livestream-overlay     2025-10   [Next]    OBS WebSocket overlay
drwxr-xr-x  threads-discord-bot    2025-08   [Node]    Discord bot + Threads preview
drwxr-xr-x  dailyval-social        2025-10   [Next]    Valorant community app
drwxr-xr-x  design-system-relianz  2024-06   [Figma]   Dual-brand design system
```

**互動：**
- Hover 整行高亮（`bg-accent/5`）+ 左側跳出 `>`
- 點擊整行進入對應頁（`/work/[slug]` 或 `/play/[slug]`）
- Mobile 簡化成 card layout

**資料結構（`content/projects.ts`）：**
```ts
export type Project = {
  slug: string
  title: string
  date: string
  stack: string
  description: string
  href: string  // /work/xxx or /play/xxx or external
  featured: boolean
}
```

**檔案：`components/sections/Projects.tsx`**

**驗收：**
- [ ] 列表呈現 `ls` 風格
- [ ] 可點擊整行
- [ ] Hover 效果符合設計
- [ ] Mobile 有合理 fallback

---

### Task 2.4：Footer 與 `$ exit 0` 收尾

**保留現有 `$ exit 0`**，增加：
- 版本號（例：`v2.1.0`，可從 package.json 讀）
- Last updated 時間戳（可從 git commit 取，或手動）
- Build info（可選）：`built with Next.js x.x on Vercel`

**檔案：`components/sections/Footer.tsx`**

**驗收：**
- [ ] 顯示版本資訊
- [ ] 資訊對齊整齊、mono font

---

## Week 3：/work 案例頁架構 + 第一個案例

### Goal
建立 `/work/[slug]` 的完整架構，並完成第一個 case study（Relianz 設計系統）。

---

### Task 3.1：MDX 設定

**安裝：**
```bash
pnpm add @next/mdx @mdx-js/loader @mdx-js/react
pnpm add gray-matter remark-gfm rehype-slug rehype-autolink-headings
```

**建立：**
- `next.config.mjs` 加入 MDX 支援
- `/content/work/[slug].mdx` 格式定義
- MDX 元件自訂（讓 heading、code block、link 都有終端機風格）

**Frontmatter 格式：**
```yaml
---
slug: relianz
title: Relianz Design System
subtitle: 為雙品牌打造統一的設計語言
role: Frontend Engineer & Designer
period: 2024/06 - 2024/10
team: [PM × 1, Backend × 2, Frontend × 1, Designer × 1]
stack: [React, TypeScript, Tailwind, Storybook, Figma]
cover: /images/relianz/cover.png
status: published
order: 1
---
```

**驗收：**
- MDX 檔案可以被讀取、渲染
- Frontmatter 可正確 parse
- Code blocks 有 syntax highlight

---

### Task 3.2：`/work` 列表頁

**結構：**
- Hero 區：`$ ls ./case-studies`
- 案例卡片 grid（2 欄 on desktop，1 欄 on mobile）
- 每張卡：封面圖 + 標題 + subtitle + 角色 + 年份 + 技術標籤
- Hover：subtle 位移 + 封面微縮放

**檔案：`app/work/page.tsx`**

**驗收：**
- [ ] 讀取 `content/work/*.mdx` 列出所有案例
- [ ] 按 frontmatter `order` 排序
- [ ] 點擊卡片進入 detail 頁

---

### Task 3.3：`/work/[slug]` Detail Page Template

**Layout：**
```
[Terminal breadcrumb: / > work > relianz]

$ cat relianz.md
─────────────────────────────

# Relianz Design System
> 為雙品牌打造統一的設計語言

[Quick Facts block]

## Context
...

## Process
...

## Technical Highlights
...

## Results
...

## Reflection
...

─────────────────────────────
$ _

[Prev / Next case navigation]
```

**自訂 MDX 元件：**
- `<QuickFacts>` 顯示 role、period、team、stack
- `<Highlight>` 用來強調關鍵 insight
- `<Diagram>` 預留給未來放圖表
- `<Callout type="insight|warning|tip">` 各種提醒 box

**檔案：`app/work/[slug]/page.tsx`**

**驗收：**
- [ ] 動態路由正常運作
- [ ] MDX 內容可正確渲染
- [ ] 所有自訂元件可用
- [ ] 404 行為正確（檔案不存在時）

---

### Task 3.4：第一個案例 — Relianz

**內容規劃**（SHUSHU 要填寫實際內容，Claude Code 只做結構）：

```
Context：
- 為何需要設計系統
- 雙品牌挑戰（Relianz 與 A.M. CPA）
- 導入 Revolut 架構的決策

Process：
1. 研究階段（拆解 Revolut）
2. Token 系統設計（顏色、字體、間距）
3. 元件庫建立
4. 雙語文件（繁中/英）

Technical Highlights：
- Color token 提取流程
- Tailwind config 客製化
- Storybook 建置
- 跨專案復用策略

Results：
- 元件數量
- 覆蓋產品範圍
- 減少的重複工時估計

Reflection：
- 回頭看會怎麼改
- 下一步計畫
```

**需要的資產：**
- 封面圖
- Token 系統的視覺化圖（可之後補）
- 元件截圖

**驗收：**
- [ ] `/work/relianz` 可訪問
- [ ] 內容結構完整
- [ ] 圖片可正常顯示
- [ ] 在列表頁可見

---

## Week 4：收尾 + 第二、三個案例 + 上線

### Goal
完成 DailyVal 與 SoftMobile 兩個案例，整合全站體驗，正式發佈 v2。

---

### Task 4.1：DailyVal 案例頁

**內容重點：**
- iOS + Next.js + CloudKit 的架構選擇
- 安全性問題的發現與修復（exposed API tokens、missing auth）
- 作為 contractor 的角色與交付

**檔案：`content/work/dailyval.mdx`**

---

### Task 4.2：SoftMobile 案例頁

**內容重點：**
- 實習期間的主要貢獻
- React Native 與 Web React 的轉換思考

**檔案：`content/work/softmobile.mdx`**

---

### Task 4.3：SEO 與 Metadata

**每一頁要有：**
- 完整的 `<title>` 與 `<meta description>`
- OG image（可先用通用版，動態 OG image 留到 phase 2）
- Twitter Card
- Canonical URL
- `robots.txt` 與 `sitemap.xml`

**技術：**
- Next.js 的 `generateMetadata` function
- OG image 用 `@vercel/og` 生成

**檔案：
- `app/layout.tsx` — root metadata
- 各頁面的 `generateMetadata` function
- `app/sitemap.ts`
- `app/robots.ts`

**驗收：**
- [ ] 分享連結有正確 OG 預覽
- [ ] Google / Bing 能索引
- [ ] Sitemap 正常生成

---

### Task 4.4：分析與效能

**加入：**
- Vercel Analytics（或 Plausible）
- Vercel Speed Insights

**效能檢查：**
- Lighthouse Performance >= 90
- LCP < 2.5s
- CLS < 0.1
- 無明顯 a11y 錯誤

**檔案：`app/layout.tsx`**

**驗收：**
- [ ] Analytics 正確上報
- [ ] Lighthouse 全部 >= 90（Performance / Accessibility / Best Practices / SEO）

---

### Task 4.5：全站整合測試

**測試項目：**
- [ ] 所有頁面可訪問
- [ ] Command Palette 在每頁可用
- [ ] Dark / Light theme 切換正常
- [ ] Mobile 所有頁面排版正確
- [ ] 鍵盤導航可完成主要流程
- [ ] 所有外部連結正確
- [ ] `resume.pdf` 仍可下載
- [ ] 404 頁面存在（週 5-6 會做更酷的版本）

---

### Task 4.6：上線前 Checklist

- [ ] 所有 console.warn / console.error 清理
- [ ] 移除開發用註解
- [ ] `.env` 變數與 Vercel 環境變數對齊
- [ ] Build 無 error
- [ ] Lighthouse 全綠
- [ ] 備份現有 shuyuan.tw 的 production build（以防 rollback）
- [ ] 準備 announcement（Twitter / Threads / Discord）

---

## 不在 Week 1-4 範圍（留給後續）

這些是 Week 5+ 的事，這份規劃不涵蓋：
- `/play` 實驗區與黑膠組件整合
- `/about` 頁
- `/stream` 頁
- `/sudo` 3D 空間
- TAPI 3D 彩蛋
- Konami code 與其他隱藏彩蛋
- 404 互動頁
- Blog / MDX 文章
- Guestbook
- Cmd+K 以外的所有 3D 互動

---

## 關鍵技術決策總結

| 項目 | 決策 | 原因 |
|------|------|------|
| Router | App Router | Server Components、MDX、Metadata API 都需要 |
| Styling | Tailwind v4 + CSS variables | 效能好、可主題化 |
| Animation | Motion (原 Framer Motion) | 體積比 GSAP 小、React 整合好 |
| Command Palette | cmdk | shadcn 也用它、a11y 完善 |
| Content | MDX | 可以在案例裡嵌入互動元件 |
| 3D（未來用） | React Three Fiber + Drei | R3F 生態最完整 |
| Theme | next-themes | SSR 友善、避免 flash |
| Icons | Lucide React | 輕量、風格統一 |

---

## 給 Claude Code 的工作建議

1. **優先處理 Task 1.1-1.4**，這是整個 v2 的基礎
2. **每個 Task 開始前**，先用 `view` 工具看現有 codebase 結構
3. **寫 TypeScript 時**，使用嚴格模式（`strict: true`）
4. **元件優先設計成 Server Component**，需要互動才改 Client Component
5. **每次完成一個 Task**，commit 時用明確訊息，例如：
   - `feat(command): add Command Palette with keyboard shortcuts`
   - `feat(hero): add typing animation and noise background`
   - `refactor(experience): make items expandable with motion`
6. **不確定的設計決策**（例如配色細節、動畫時長），先實作但留 TODO 標記，等 SHUSHU 審閱
7. **不要過度工程**，能用 CSS 解決的不用 JS，能用原生 HTML 不用元件庫
8. **參考風格**：rauno.me、emilkowal.ski、cmdk.paco.me

---

## Questions for SHUSHU（Claude Code 若遇到不確定時問這些）

- Next.js 是否已是 15.x 與 App Router？
- 現有的 Tailwind 版本？
- 現有的專案結構是怎樣組織的？
- 有無 CI / deploy pipeline 需要注意？
- PDF 履歷是靜態檔案還是動態生成？
- 目前首頁的內容是硬編碼還是從某處讀取？