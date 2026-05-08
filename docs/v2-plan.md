# shuyuan.tw v2 升級計畫

> 定位：終端機作品集 × 互動實驗場  
> 主軋：Terminal 風格  
> 彩蛋：3D、互動、動畫（觸發式，不自動播放）  
> 調性：Subtle、高級感、每個細節都有意圖

---

## 核心設計哲學

Rauno.me 教會我們一件事：**好的互動不是炫技，是獎勵好奇心**。你的網站主體保持安靜專業，但每個看似平凡的元素都藏著「再點一下會發生什麼」的期待。

這份計畫的三個原則：

1. **Terminal-first** — 所有 UI 先用終端機語彙思考（`$`、`>`、`//`、`cat`、`ls`）
2. **互動皆有命令感** — 彩蛋觸發像在輸入指令，而不是「點擊炫砲按鈕」
3. **3D 只用在值得的地方** — 不為 3D 而 3D，每個 3D 元素都有敘事理由

---

## 保留現有的識別資產

你的 shuyuan.tw 已經做對的部分（**不要砍掉**）：

- 終端機配色與 monospace 字體
- `$ whoami`、`$ Position`、`$ Location` 的 prompt 語法
- `[$ cat resume.pdf_]` 按鈕（光標閃爍太對了）
- Local Time 即時顯示
- `// Overview`、`// Experience` 的 comment 式分區
- `$ exit 0` 當 footer
- 綠色終端機色系

這些是你的「品牌資產」，v2 的所有新元素都要配合這套語言。

---

## 資訊架構（對照 v1 / v2）

```
v1（現在）                          v2（目標）
/                                   /                        ← 主頁擴充
└── /resume.pdf                     ├── /resume.pdf          ← 保留
                                    ├── /work                ← 新增
                                    │   ├── /relianz
                                    │   ├── /dailyval
                                    │   └── /softmobile
                                    ├── /play                ← 新增（實驗區）
                                    │   ├── /vinyl
                                    │   ├── /overlay
                                    │   └── /bots
                                    ├── /stream              ← 新增
                                    ├── /about               ← 新增
                                    └── /sudo                ← 彩蛋頁
```

---

## 首頁升級（`/`）

### Hero 區

**保留**：
- `# $ shu/dev` 標題
- Loading 動畫
- `$ cat resume.pdf_` 按鈕

**新增彩蛋**：

1. **打字效果的標題**
   - `$ whoami_` 游標閃爍，訪客能看到「正在執行」的感覺
   - 首次載入時打字完成（約 1.5 秒）
   - **互動點**：點擊標題會重新播放動畫

2. **背景 subtle 效果（選一即可）**
   - 選項 A：CRT 掃描線 + scanline noise（非常安靜、很像老終端機）
   - 選項 B：背景極淡的 dot grid，游標經過時 dots 輕微位移（parallax）
   - 選項 C：dithered gradient（最 subtle，但最有 rauno 感）

   我個人最推 **C**，搭配 CSS + SVG noise 就能做，效能好、符合「高級感」

3. **Hero 右上角的神祕元素**
   - 一個看似靜態的小方塊（8px × 8px）
   - Hover 時變成 tooltip：`> press \` to toggle CLI`
   - 這就是埋點提示全站彩蛋的入口

### Command Palette（⌘ K / 反引號 `）

**這個是你整個網站最強的彩蛋，也是技術展示**

按下 backtick 或 ⌘K 時，畫面底部滑出一個 terminal bar（像 Vercel dashboard 的命令列），可以打：

```
> cd /work/relianz          切換到 Relianz 案例頁
> cd /play/vinyl            去看黑膠組件
> cat about.md              開啟 About
> ls projects               列出所有專案
> open github               開啟 GitHub
> theme dark                切換主題
> sudo                      進入彩蛋頁
> help                      列出所有指令
> clear                     清空
> exit                      關閉 CLI
```

**技術實作**：
- cmdk 套件（shadcn 的 Command）
- 鍵盤導航、模糊搜尋
- 指令歷史（上下鍵）

**為什麼這個值得做**：
- 完美貼合終端機主軋
- 是 a11y（不用滑鼠也能逛完整站）
- 展示你對 DX 的品味（工程主管超吃這套）
- 實作難度中等但體感炸裂

---

### Experience 區塊升級

**現在**：扁平的公司列表，只有標籤

**新版本**：保留一樣的視覺，但每一筆 Experience 變成可展開的 detail

```
▸ Relianz 友信創新                                    09.2023 – now
  Frontend Engineer
  [TypeScript] [Next.js] [React] [Go] [Tailwind]
  
  （點擊 ▸ 展開）
  ─────────────────────────────────────────
  $ cat relianz.md
  
  簡短 2-3 段的摘要 + 關鍵專案列表
  → 看完整案例：/work/relianz
```

**互動**：
- ▸ 三角形旋轉成 ▾
- 展開內容 fade + slide in（120ms，subtle）
- 要更多細節就點連結去 case study 頁

---

### Projects 區塊升級

**現在**：只有 DailyVal Social 一行

**新版本**：做成 `ls` 指令輸出的視覺

```
$ ls -la ./projects

drwxr-xr-x  vinyl-component       2025-11-15   CSS/SVG  pure CSS 黑膠唱片
drwxr-xr-x  livestream-overlay    2025-10-02   Next.js  WebSocket + OBS 整合
drwxr-xr-x  threads-discord-bot   2025-08-20   Node.js  Discord bot + Threads 預覽
drwxr-xr-x  dailyval-social       2025-10-01   Next.js  Valorant 社群 app
drwxr-xr-x  design-system-relianz 2024-06-10   Figma    雙品牌設計系統
```

每一行：
- Hover 時整行高亮 + 左側出現 `>` 指示符
- 點擊進入 `/play/[slug]` 或 `/work/[slug]`
- 完全符合你的終端機美學

---

## 工作案例頁（`/work/[slug]`）

**整體結構**（每頁都遵守）：

```
$ cat relianz.md
──────────────────────────────

# Relianz Design System

> 為友信創新與 A.M. CPA 雙品牌打造的統一設計系統

## Quick Facts
role     : Frontend Engineer & Designer  
period   : 06.2024 – 10.2024  
team     : PM × 1 / Backend × 2 / Frontend (me) × 1 / Designer (me) × 1  
stack    : Figma, React, TypeScript, Tailwind, Storybook

## Context
［為什麼要做這件事、要解決什麼問題］

## Process
［分 3-5 個階段、每階段的決策與思考］

## Technical Highlights
［可以放 live demo 的地方！例如：token 系統的視覺化］

## Results
［具體數字：元件數量、覆蓋率、減少的重複工時］

## Reflection
［如果重做會怎麼改］

──────────────────────────────
$ _
```

**每個案例頁可以埋的互動彩蛋**：

- **Relianz**：token 系統的 live playground（調整滑桿看顏色變化）
- **DailyVal**：嵌入 iOS app 的互動 mockup（iPhone 外框 + 可互動截圖）
- **Livestream Overlay**：直接嵌入你的黑膠組件 live demo

---

## 實驗區 `/play`

這個區塊是 v2 的**靈魂**——工程主管看完會被圈粉的地方。

### 列表頁設計

用 grid 但每張卡都是 live preview 而不是截圖：

```
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│                 │  │                 │  │                 │
│  [黑膠旋轉中]    │  │  [overlay demo] │  │  [bot 訊息流]   │
│                 │  │                 │  │                 │
├─────────────────┤  ├─────────────────┤  ├─────────────────┤
│ vinyl.css       │  │ overlay.tsx     │  │ bot.ts          │
│ pure CSS        │  │ websocket demo  │  │ node.js         │
│ 3 days · 2025   │  │ 1 week · 2025   │  │ 2 days · 2025   │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

**卡片互動**：
- Hover 時啟動 live preview（黑膠開始轉、overlay 開始跳訊息）
- Cmd+click 開新分頁查看源碼
- 點擊進入完整實驗頁

### 個別實驗頁

每個 `/play/[slug]` 的結構：

```
$ node vinyl.js
──────────────────────────────

[Live Demo 區域 - 佔 60vh]
  ↑ 使用者可以互動

## The Idea
一段 what & why

## The Process
關鍵決策與 iteration 過程

## Code Snippets
關鍵程式碼（不是全部）

## Try it yourself
GitHub link / CodeSandbox

──────────────────────────────
$ _
```

---

## 3D 彩蛋的觸發點設計

這是你選擇「3D 為輔」的關鍵——**3D 不出現在主要視覺**，而是藏在這些地方：

### 1. 首頁右下角的 TAPI 彩蛋
- 一個小小的 3D 狗狗 model（低 poly、wireframe 風格更配終端機）
- 閒置 30 秒後從畫面底部探頭一下又縮回去
- 點擊會跑出來繞場一圈（有音效開關）
- 技術：React Three Fiber + GLB 低 poly 模型

### 2. `/sudo` 彩蛋頁
- 只能透過 Command Palette 輸入 `sudo` 或在網址列輸入才能到
- 整個頁面是一個 3D 互動空間
- 可以走動、探索（WASD + 滑鼠）
- 空間裡有你的 side projects 作為 3D 物件陳列
- 像 bruno-simon.com 但風格更 subtle、更終端機
- **這就是你的「網站互動 + 3D」實力證明**
- 技術：R3F + Drei + 簡單 first-person controls

### 3. 404 頁面的互動
- 404 數字做成 3D、可拖曳、有物理
- 可以把它們丟出畫面
- 技術：R3F + @react-three/rapier

### 4. About 頁的 Timeline 3D 化
- 時間軸做成 3D 卷軸或 spiral
- 滾動驅動 3D 相機（scrollytelling）
- 技術：R3F + GSAP ScrollTrigger 或 Motion scroll

### 5. Experience 卡片的細節
- 每個公司 logo hover 時有 subtle 的 3D 傾斜（CSS transform，不用 R3F）
- 這個完全不影響效能，但很有質感

---

## 互動彩蛋總清單

所有彩蛋都不自動播放、都需要使用者觸發：

| 觸發方式 | 效果 | 技術 |
|---------|------|------|
| `` ` `` 或 ⌘K | 開啟 Command Palette | cmdk |
| 點擊 Hero 標題 | 重新播放打字動畫 | React state |
| Hover 隱藏方塊 | 顯示 CLI 提示 tooltip | CSS + 狀態 |
| 30 秒閒置 | TAPI 從底部探頭 | setTimeout + R3F |
| 點擊 TAPI | 狗狗繞場動畫 | R3F animation |
| Konami code | 進入 CRT 故障模式（glitch） | Keydown listener + CSS filter |
| 輸入 `sudo` | 進入 3D 空間 | Router |
| 輸入 `theme dark/light` | 切換主題 | CSS variables |
| 輸入 `rm -rf /` | 假裝刪除（螢幕抖動、文字碎裂）然後恢復 | 動畫 |
| Console.log | 藏招募訊息 `若你在看 console，我們聊聊？` | console.log on mount |
| 滑鼠長按 Logo | UI 開始融化（liquid effect） | shader / SVG filter |
| 連按 `?` 三次 | 顯示彩蛋清單（但只顯示一半） | Keydown listener |

---

## 效能策略（你選「中間，觸發式」）

**預設載入**：
- 只載 Hero + 基本 UI + Command Palette
- 3D 相關全部 dynamic import
- Lighthouse 目標：Performance 90+

**延遲載入**：
- TAPI 模型（閒置偵測觸發）
- `/sudo` 頁面的整個 3D 場景（路由到時才載）
- Konami code 的 glitch shader（觸發時載）

**具體做法**：
```tsx
const Sudo3D = dynamic(() => import('./Sudo3D'), {
  ssr: false,
  loading: () => <TerminalLoader />
})
```

**Mobile 策略**：
- Command Palette 仍可用（螢幕底部 sheet）
- 3D 彩蛋在 mobile 全部關閉或降級為 2D 動畫
- 用 `matchMedia('(hover: hover)')` 判斷

---

## 風格調性細節（Rauno 式 Subtle）

**動畫 easing**（這個很關鍵）：
```css
/* Rauno 風格：短、快、微彈性 */
transition: all 120ms cubic-bezier(0.16, 1, 0.3, 1);

/* 不要用 ease-in-out，感覺遲鈍 */
/* 不要用 300ms 以上的 transition，失去俐落感 */
```

**Hover 效果**：
- 微位移（1-2px）而不是放大
- 顏色從 `#888` 到 `#fff` 這種 subtle 變化
- 絕對不要 box-shadow 放大感

**字體層級**：
- 主要字：Geist Mono / JetBrains Mono / IBM Plex Mono
- 輔助字（標題）：可以用 Geist Sans 當對比
- 大小盡量克制（14-16px 是標準，不要動不動 48px）

---

## 實作優先序（建議 3 個月路線）

### Week 1-2：基礎架構
- 改 Next.js App Router（如果還沒用）
- 加 Command Palette（cmdk）
- Hero 區動畫升級
- `/work/[slug]` 第一頁：Relianz case study

### Week 3-4：內容擴充
- Experience 卡片可展開
- Projects 區塊改成 `ls` 風格
- `/play` 列表 + 第一個實驗（黑膠組件）
- `/about` 頁

### Week 5-6：3D 彩蛋第一批
- TAPI 3D 彩蛋
- Konami code glitch
- Console.log 招募訊息
- 404 頁面互動

### Week 7-8：3D 彩蛋大招
- `/sudo` 3D 空間（你的重頭戲）
- Timeline 3D 化（如果有做 `/about`）

### Week 9-12：餘韻
- `/stream` 頁面 + Twitch/Discord 串接
- 寫第一篇 blog（推薦：黑膠組件製作過程）
- SEO / OG image / analytics
- 正式公開（Twitter、Discord 社群宣傳）

---

## 你可能會糾結的幾個問題

**Q：`/sudo` 的 3D 空間會不會太花時間做？**  
A：不會，因為這就是你的求職作品。如果你能把「走進 3D 空間看我的作品」做出來，這一個頁面就值得面試機會。可以先做 MVP（一個房間、3 個物件），之後再擴充。

**Q：3D 模型要自己做嗎？**  
A：TAPI 可以找 low-poly 免費模型改（Sketchfab CC0）或 Blender 簡單建模。`/sudo` 空間用基本幾何體就很有味道（reference：rauno.me 的實驗頁）。

**Q：這些彩蛋 HR 會看到嗎？**  
A：**不會，這是刻意的**。HR 用 PDF 履歷過濾，工程主管才會進作品集網站深挖。彩蛋是給後者準備的驚喜。

**Q：要不要做多語言？**  
A：你的終端機風格英文為主就好（`$ whoami`、`cat`、`ls` 這些指令本來就是英文）。中文版可以只做案例頁內的敘事段落切換。

---

## 參考連結（強化你的品味）

- [rauno.me](https://rauno.me) — 你的風格對標
- [ui.dev/sudo](https://ui.dev) — Command Palette 範例
- [cmdk.paco.me](https://cmdk.paco.me) — cmdk 套件
- [bruno-simon.com](https://bruno-simon.com) — 3D 空間的極致範例（太狂了不用學全部）
- [emilkowal.ski/ui](https://emilkowal.ski/ui) — Vaul 作者，互動極品
- [joshwcomeau.com](https://joshwcomeau.com) — 溫度 + 互動平衡的好例子
- [rauchg.com](https://rauchg.com) — Vercel CEO 極簡作品集（另一種極端）

---

## 最後一件事

你選的組合（終端機 + 3D 彩蛋 + subtle + 觸發式）其實是**工程師作品集的最佳解**——

- HR 不會被嚇到（主頁依然專業）
- 工程主管會被圈粉（彩蛋與 3D 證明技術實力）
- 同業會轉推（Twitter、Discord 會有討論聲量）
- 你本人做得開心（因為每個彩蛋都有玩心）

這不只是作品集，是一份「用 HTML/CSS/JS 寫的自我介紹信」，而且會是你未來三年最好的名片。
