# 網站文案對照表

> 修改原則：**MDX / JSON 優先**（改一個地方全站生效）；Components 裡的文字通常是靜態 UI 標籤，改完要重 build 才生效。

---

## 1. 首頁（`/`）

### Hero 區塊

**檔案：`components/sections/Hero.tsx`**

| 文案 | 說明 |
|------|------|
| `$ shu/dev` | 主標題（打字動畫） |
| `Frontend Engineer (UI/UX)` | 副標題 |
| `Press \` to open CLI` | CLI 提示文字 |

### Overview 區塊

**檔案：`components/overview.tsx`**

| 文案 | 說明 |
|------|------|
| `$ Position` / `$ Location` / `$ Portfolio` / `$ Email Address` / `$ Local Time` | 欄位 label |
| `// same time` / `// Xh ahead` / `// Xh behind` | 時差顯示文案 |

> 實際的職稱、地點、Email 值來自 `data/resume.json` → `basics` 欄位

### About 區塊

**檔案：`components/about.tsx`**

| 文案 | 說明 |
|------|------|
| `$ whoami` | 指令 label |
| 自我介紹段落 | 讀取 `data/resume.json` → `summary`，改 JSON 即可 |

### Projects 區塊

**檔案：`components/projects.tsx`**

| 文案 | 說明 |
|------|------|
| `$ ls -la ./projects` | 區塊標題 |
| 六筆專案的 name / date / tag / description | 硬編碼在檔案頂端的 `PROJECTS` 陣列（前四筆對應履歷 Projects） |

---

## 2. Work 案例頁（`/work` + `/work/[slug]`）

### 案例清單頁

**檔案：`app/work/page.tsx`**

- SEO：`Work`、`Case studies and engineering work by Shuyuan.`

### 每個案例的內文

**檔案：`content/work/relianz.mdx`、`content/work/dailyval.mdx`、`content/work/softmobile.mdx`**

每份 MDX 最上方的 frontmatter 控制卡片顯示：

```yaml
title:       # 大標題
subtitle:    # 副標（案例卡片上顯示）
role:        # 你的角色
year:        # 年份
stack:       # 技術標籤（陣列）
description: # 案例一行摘要
```

**frontmatter 以下**就是完整案例內文，直接改 Markdown 即可。

---

## 3. Play 實驗頁（`/play` + `/play/[slug]`）

### 實驗清單頁

**檔案：`app/play/page.tsx`**

- SEO：`Play`、`Interactive experiments and live component demos by Shuyuan.`

### 每個實驗的內文

**檔案：`content/play/vinyl.mdx`、`content/play/discord-bot.mdx`、`content/play/overlay.mdx`**

frontmatter 欄位：

```yaml
title:       # 實驗名稱
subtitle:    # 副標
duration:    # 製作花了多久
year:        # 年份
stack:       # 技術標籤
difficulty:  # beginner / intermediate / advanced
description: # 一行說明
```

---

## 4. About 頁（`/about`）

**檔案：`app/about/page.tsx`**

頁面裡有幾個區塊，文案**全部硬編在這一個檔案**（不從 JSON 讀）：

| 區塊 | 說明 |
|------|------|
| `// story` | 四段自我敘述段落（`I started in iOS...` 等） |
| `// now` | 目前在做什麼、在學什麼、在聽什麼（每月應更新） |
| `// how I work` | 工作風格標籤與說明（`Design first`、`Async-default` 等） |
| `// beyond code` | 生活面（Valorant、音樂、咖啡、Tapi 等） |
| `NOW_UPDATED` 常數 | 「// now」區塊最後更新日期（格式 `YYYY-MM-DD`） |

**`app/about/Timeline.tsx`**

- 時間軸事件：`2019 Feng Chia University`、`2022 SoftMobile`...，每筆有 `year`、`label`、`description`
- 硬編碼在元件頂端的 `EVENTS` 陣列，直接改

**`app/about/Toolbox.tsx`**

- 12 個工具名稱，硬編在元件頂端的陣列，直接改

---

## 5. Stream 頁（`/stream`）

**`components/stream/TwitchSection.tsx`**

- Twitch 頻道介紹段落（`I stream on Twitch — a mix of gaming...`）
- 類型標籤：`Chatting`、`Gaming`、`Sometimes coding`

**`components/stream/DiscordWidget.tsx`**

- Discord 社群介紹段落（`A community for gaming, design, and dev conversations...`）

---

## 6. /sudo 3D 空間

**檔案：`app/sudo/page.tsx`**

- 進場動畫文字序列：`$ sudo enter_space/`、`> authenticating...`、`> loading assets...`、`> ready.`
- Touch 裝置提示：`this room requires a mouse and desktop browser`
- 退出提示：`[esc] exit`

**`components/3d/sudo/CRTMonitor.tsx`**（如果有的話）

- CRT 螢幕內的輪播文字（`$ whoami`、職稱介紹、`$ ls /things-i-love` 等）

---

## 7. 全站共用

### Navbar

**檔案：`components/navbar.tsx`**

- Logo：`$ shu/dev`
- Aria label：`Open command palette`、`Toggle theme`

### Footer

**檔案：`components/footer.tsx`**

- `$ exit 0`（保留）
- `© [year] SHUU`

### Command Palette 指令說明

**檔案：`lib/commands.ts`**

每條指令有 `label`（顯示文字）和 `description`（副說明），直接改對應欄位：

| id | 目前 description |
|----|-----------------|
| `nav-home` | `Go to home` |
| `nav-work` | `View case studies` |
| `nav-about` | `About Shuyuan` |
| `nav-stream` | `Twitch & Discord live status` |
| `action-resume` | `Download resume`（`/resume.pdf`，英文版） |
| `action-resume-zh` | `Download resume (繁體中文)`（`/resume-zh.pdf`） |
| `ext-github` | `github.com/SHUSHU010829` |
| `ext-linkedin` | `linkedin.com/in/shuyuanchuang` |
| `ext-email` | `shuyuan010829@gmail.com` |
| `sys-whoami` | `Go to about page` |

---

## 8. 結構化資料（SEO + Schema.org）

**`app/layout.tsx`**（root metadata）

- `title`：`shu/dev`
- `description`：`Frontend Engineer — shuyuan.tw`
- `creator`：`Shuyuan Chuang`
- Schema.org `Person`：`name`、`jobTitle`、`url`、`sameAs`（social links）

**各頁面的 `metadata` export**（同頁面的 `page.tsx`）

- `title`、`description`、`openGraph.title`、`openGraph.description`

---

## 9. Resume JSON（`data/resume.json`）

這個檔案的資料會被多個元件讀取（Experience、Overview 欄位值等）：

| 欄位 | 顯示在哪 |
|------|---------|
| `basics.title` | Overview `$ Position` 的值 |
| `basics.location` | Overview `$ Location` 的值 |
| `basics.email` | Overview `$ Email Address` 的值 |
| `basics.summary` | 可能用於 SEO description |
| `experience[].company` | Experience 區塊公司名 |
| `experience[].role` | Experience 區塊職稱 |
| `experience[].highlights[]` | Experience 展開後的條列說明 |
| `summary` | 首頁 `$ whoami` 段落 |
| `projects[]` | Typst PDF 的 Projects 區塊（`showOnResume: true`）；網站首頁仍用 `projects.tsx` 靜態陣列 |

---

## 修改優先順序建議

1. **`data/resume.json`** — 職稱、地點、Experience 內容，改一個地方多元件生效
2. **`app/about/page.tsx`** — Story / Now / How I Work 是最多個人敘述的地方
3. **`content/work/*.mdx`** — 三個案例的內文
4. **`components/about.tsx`** — 首頁那段自我介紹（目前文案很 generic）
5. **`components/projects.tsx`** → `PROJECTS` 陣列 — 專案描述文字
6. **`content/play/*.mdx`** — 三個實驗的描述
7. **`components/stream/TwitchSection.tsx`** + **`DiscordWidget.tsx`** — 社群介紹
