# shuyuan.tw v2 — Week 5-8 開發規劃

> 接續 Week 1-4：Command Palette + 首頁升級 + `/work` 架構  
> 本階段目標：差異化彩蛋、3D 互動、`/play` 實驗區、社群整合  
> 所有規則沿用 `CLAUDE.md`

---

## 本階段戰略定位

Week 1-4 做的是「很棒的工程師作品集」。  
Week 5-8 做的是「**會被轉推的作品集**」。

前者讓面試官想約你面試，後者讓同業主動為你宣傳。這階段每個功能都有 **社群傳播意圖**：
- `/sudo` 3D 空間：Twitter 友善（螢幕截圖就會被 retweet）
- TAPI 彩蛋：溫度 + 記憶點
- Konami code：開發者會心一笑
- `/play` 實驗區：證明技術深度
- `/stream` 頁：展現「工程師之外」的維度

---

## 前置檢查

Week 1-4 以下 Task 必須完成，才能開始 Week 5：

- [ ] Command Palette 可用（本階段要新增指令）
- [ ] 至少 1 個 case study 上線（`/work/relianz`）
- [ ] CSS variables 系統完整
- [ ] Motion 已安裝
- [ ] 設計 token 可用

**需要新增的套件：**
```bash
pnpm add three @react-three/fiber @react-three/drei
pnpm add @vercel/og
pnpm add -D @types/three
```

---

## Week 5：/play 實驗區 + 輕量彩蛋

### Goal
建立 `/play` 架構、遷移黑膠組件作為第一個實驗、加入前三個輕量彩蛋（Konami、console 訊息、滑鼠彩蛋）。

---

### Task 5.1：/play 路由與列表頁

**目的**：建立 `/work` 架構的孿生頁面，但更玩心、可 live preview。

**關鍵差異（vs /work）：**

| 面向 | /work | /play |
|------|-------|-------|
| 定位 | 正式案例、有商業脈絡 | 實驗、純技術、玩心 |
| 卡片 | 封面圖 + 描述 | **Live preview + 描述** |
| 呈現 | 嚴謹敘事 | 技術深度 + 實驗過程 |
| 資訊層次 | Quick Facts 為主 | 開發時間 / 難度 / 技術關鍵字 |

**檔案結構：**
```
/app/play
  page.tsx                    # 列表頁
  [slug]/
    page.tsx                  # 實驗 detail
/content/play
  vinyl.mdx
  overlay.mdx
  discord-bot.mdx
/components/play
  ExperimentCard.tsx          # 含 live preview 的卡片
  LivePreview.tsx             # 封裝 iframe / inline demo
  MetaBar.tsx                 # 難度、時長、技術標籤
```

**列表頁設計（`/app/play/page.tsx`）：**

```
// Hero
$ cd /play
$ ls -la

// Grid 區（2-column on desktop, 1-column on mobile）
┌─────────────────────────┐  ┌─────────────────────────┐
│ [Live: 旋轉中的黑膠]     │  │ [Live: 跳動的訊息 UI]    │
│                         │  │                         │
│ vinyl-component         │  │ livestream-overlay      │
│ 3 days · CSS-only       │  │ 1 week · WebSocket      │
│ [CSS] [SVG] [@keyframes]│  │ [Next] [WebSocket]      │
└─────────────────────────┘  └─────────────────────────┘
```

**`<ExperimentCard>` 實作重點：**
- 預設顯示 placeholder（不消耗資源）
- Viewport 進入視野 + Hover 時才啟動 live preview
- 使用 Intersection Observer + `useState`
- Mobile：不自動播放，點擊一次才啟動（節省電量）

**`<LivePreview>` 三種模式：**
1. **inline mode** — 直接 render React 元件（黑膠組件用這個）
2. **iframe mode** — 獨立 HTML 檔案嵌入（Discord bot 預覽用這個）
3. **video mode** — 預錄 webm（複雜的系統展示用這個）

**驗收：**
- [ ] `/play` 路由可訪問
- [ ] 至少顯示 3 張 placeholder 卡片（資料從 `content/play` 讀取）
- [ ] Hover 卡片有 subtle 效果（符合 `CLAUDE.md`）
- [ ] Mobile 排版正確
- [ ] 在 Command Palette 新增 `cd /play`、`ls ./play` 指令

---

### Task 5.2：黑膠組件作為第一個實驗

**目的**：把你既有的黑膠組件正式納入作品集，做成可 live preview + 文章說明的完整實驗頁。

**需求：**

1. **組件本身（如果還沒獨立）：**
   - 抽成純組件：`components/experiments/Vinyl/Vinyl.tsx`
   - Props 設計：`{ isPlaying: boolean, coverUrl?: string, size?: number }`
   - 確保可以在任何地方 import 與 embed

2. **實驗頁 `/play/vinyl`：**
   ```mdx
   ---
   slug: vinyl
   title: Pure CSS Vinyl Record
   subtitle: 用 CSS 與 SVG 做一個會轉的黑膠唱片
   duration: 3 days
   year: 2025
   stack: [CSS, SVG, '@keyframes']
   difficulty: medium
   status: published
   ---
   
   <LivePreview>
     <Vinyl isPlaying={true} coverUrl="..." />
   </LivePreview>
   
   ## Why
   為什麼要做這個（搭配直播 overlay 的需求）
   
   ## How
   關鍵技術決策：
   - 為什麼全 CSS 不用 canvas？
   - SVG 紋理的分層畫法
   - `@keyframes` 與 `animation-play-state` 的 trick
   
   ## Try it
   [互動區：點擊切換播放/暫停、調整轉速滑桿]
   
   ## Code
   關鍵片段（不是全部，保留 GitHub link）
   ```

3. **MDX 自訂元件（在 `/components/mdx/`）：**
   - `<LivePreview>` — 包裝 demo 區塊
   - `<CodeSnippet lang="css">` — 帶 syntax highlight
   - `<InteractivePlayground>` — 滑桿 / 開關控制 props

**驗收：**
- [ ] `/play/vinyl` 可訪問
- [ ] 黑膠組件在頁面上 live 運作
- [ ] 有 Try it 互動區（至少 1 個可調參數）
- [ ] MDX 自訂元件可用
- [ ] `/play` 列表頁顯示此實驗，hover 可看 live preview

---

### Task 5.3：彩蛋 1 — Console.log 招募訊息

**最輕量的彩蛋**，但開發者會看到。

**檔案：`components/EasterEgg/ConsoleMessage.tsx`**

```tsx
'use client'
import { useEffect } from 'react'

export function ConsoleMessage() {
  useEffect(() => {
    const styles = {
      title: 'color: #00D97E; font-size: 16px; font-family: monospace; font-weight: bold;',
      body:  'color: #9a9a9a; font-size: 13px; font-family: monospace; line-height: 1.6;',
      accent: 'color: #00D97E; font-family: monospace;',
    }
    
    console.log('%c$ whoami', styles.title)
    console.log('%cHey there, fellow dev 👋', styles.body)
    console.log(
      '%cIf you\'re reading this, we should probably talk.\nhttps://shuyuan.tw → %ccat contact.md',
      styles.body,
      styles.accent,
    )
    console.log('%c$ _', styles.title)
  }, [])
  
  return null
}
```

**放在 root layout**，確保每頁都會執行。

**驗收：**
- [ ] 任何頁面打開 DevTools Console 都能看到格式化訊息
- [ ] 顏色符合 design token
- [ ] 訊息語氣親切、不做作

---

### Task 5.4：彩蛋 2 — Konami Code 故障模式

**觸發**：↑↑↓↓←→←→BA

**效果**：整頁進入「CRT 故障」模式 10 秒，然後恢復。

**實作重點：**

1. **Global Keydown listener（`hooks/useKonamiCode.ts`）：**
   ```tsx
   const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown',
                   'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a']
   
   export function useKonamiCode(onTrigger: () => void) {
     const buffer = useRef<string[]>([])
     useEffect(() => {
       const handler = (e: KeyboardEvent) => {
         buffer.current = [...buffer.current, e.key].slice(-KONAMI.length)
         if (buffer.current.join(',') === KONAMI.join(',')) {
           onTrigger()
           buffer.current = []
         }
       }
       window.addEventListener('keydown', handler)
       return () => window.removeEventListener('keydown', handler)
     }, [onTrigger])
   }
   ```

2. **故障 CSS 效果（`components/EasterEgg/GlitchMode.tsx`）：**
   - SVG filter（`<feTurbulence>` + `<feDisplacementMap>`）
   - 整頁 `filter: url(#glitch)`
   - RGB 分離（`text-shadow: 2px 0 red, -2px 0 cyan`）
   - 偶爾 skew 位移
   - 底部顯示「> fatal: segmentation fault」然後恢復

3. **觸發後的反饋：**
   - 前 1 秒：全頁卡頓
   - 1-9 秒：間歇閃爍、RGB 分離
   - 10 秒：恢復 + console 跳出「> recovered.」

**尊重 `prefers-reduced-motion`：** 直接 return null 不觸發。

**驗收：**
- [ ] Konami code 正確觸發
- [ ] 故障效果有視覺衝擊但不永久
- [ ] 10 秒後自動恢復
- [ ] Reduced motion 使用者不會觸發

---

### Task 5.5：彩蛋 3 — 滑鼠長按 Logo 融化效果

**觸發**：長按首頁 logo / 標題 超過 800ms

**效果**：標題開始「液化」變形，放開後彈回原狀。

**實作：**
- SVG `<feGaussianBlur>` + `<feColorMatrix>` 做 liquid 效果
- Motion 搭配 `onPointerDown` / `onPointerUp` + `setTimeout`
- 視覺上像標題被按住融化滴落

**驗收：**
- [ ] 長按 800ms+ 後觸發
- [ ] 放開手後 spring 彈回
- [ ] Mobile 長按也可觸發
- [ ] 不影響正常點擊（短按）

---

## Week 6：3D 基礎 + TAPI 彩蛋

### Goal
引入 React Three Fiber、建立 3D 元件規範、完成 TAPI 彩蛋作為 R3F 的首個落地。

---

### Task 6.1：R3F 基礎架構

**目的**：不讓 3D 套件拖累主 bundle、建立可重用的 3D 基礎建設。

**檔案結構：**
```
/components/3d
  Canvas3D.tsx            # 封裝 R3F Canvas，統一 settings
  Lights.tsx              # 全站共用光源預設
  useReducedMotion3D.ts   # a11y hook（3D 版）
/lib
  loadModel.ts            # 模型 loader with cache
/public/models
  tapi.glb                # 狗狗模型（Week 6.3 加入）
```

**`<Canvas3D>` 封裝：**

```tsx
'use client'
import { Canvas, type CanvasProps } from '@react-three/fiber'
import { Suspense } from 'react'

type Canvas3DProps = Omit<CanvasProps, 'gl'> & {
  performance?: 'low' | 'high'
}

export function Canvas3D({ performance = 'low', children, ...props }: Canvas3DProps) {
  return (
    <Canvas
      dpr={performance === 'low' ? [1, 1.5] : [1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      {...props}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}
```

**Dynamic import 規則：**
- 任何 3D 元件一律 `dynamic(() => import(...), { ssr: false })`
- 提供 fallback UI（最起碼 `<Skeleton />`）

**驗收：**
- [ ] 可以 `import { Canvas3D }` 正常運作
- [ ] 主 bundle（首頁 JS）**沒有** three.js 的依賴
- [ ] Lighthouse Performance 仍 >= 90

---

### Task 6.2：TAPI 模型取得與預處理

**流程：**

1. **找 CC0 低 poly 狗模型**
   - 來源：Poly Pizza、Sketchfab（filter: CC0）、Quaternius
   - 挑選原則：多邊形 < 3000、格式 `.glb`、風格 low-poly
   - 建議關鍵字：`low poly dog`、`toon dog`、`poodle`

2. **預處理（用 gltf-pipeline）**
   ```bash
   npx gltfpack -i original.glb -o tapi.glb -cc
   # 目標：檔案大小 < 200KB
   ```

3. **放置**：`/public/models/tapi.glb`

4. **Drei 的 useGLTF 預載**
   ```tsx
   useGLTF.preload('/models/tapi.glb')
   ```

**如果找不到適合的模型**：先用 `<Box />` + `<Sphere />` 拼一個方塊狗，可以後續再替換（model 替換不影響邏輯）。

**驗收：**
- [ ] 模型檔案 < 200KB
- [ ] 可以在空白頁面載入顯示
- [ ] 有 fallback（Box + Sphere 版本）

---

### Task 6.3：TAPI 閒置彩蛋

**觸發條件：**
- 使用者停留首頁 30 秒以上
- 沒有滑鼠移動、鍵盤輸入、滾動
- 僅桌面版觸發（Mobile 關閉）

**行為：**
1. 畫面右下角從底部冒出一隻小狗（低 poly）
2. 搖尾巴 2-3 秒
3. 再次閒置 60 秒：狗狗走過整個螢幕下方然後離開
4. 任何互動：立刻乖乖坐好、等 30 秒循環

**檔案：`components/EasterEgg/TapiIdle.tsx`**

```tsx
'use client'
import dynamic from 'next/dynamic'
import { useIdle } from '@/hooks/useIdle'
import { useIsDesktop } from '@/hooks/useIsDesktop'

const TapiCanvas = dynamic(() => import('./TapiCanvas'), { ssr: false })

export function TapiIdle() {
  const isIdle = useIdle(30_000)
  const isDesktop = useIsDesktop()
  
  if (!isDesktop || !isIdle) return null
  
  return (
    <div className="fixed bottom-0 right-8 w-48 h-48 pointer-events-auto">
      <TapiCanvas />
    </div>
  )
}
```

**需要建立：**
- `hooks/useIdle.ts` — 閒置偵測 hook
- `hooks/useIsDesktop.ts` — 螢幕尺寸判斷
- `TapiCanvas.tsx` — 實際 R3F 場景（Canvas3D + model + 動畫）

**互動：**
- Hover 狗狗：微微抬頭看滑鼠（追蹤游標）
- 點擊狗狗：吠一聲（可選音效，預設靜音，可切換）+ 跳一下
- Command Palette 加入隱藏指令：`tapi` → 強制觸發

**驗收：**
- [ ] 30 秒閒置後狗狗出現
- [ ] 滑鼠移動立刻重設計時
- [ ] Hover 時狗狗頭會轉
- [ ] 點擊有反饋
- [ ] Mobile 完全不觸發
- [ ] Reduced motion 使用者關閉
- [ ] 3D 資源在觸發前完全不載入

---

### Task 6.4：彩蛋清單頁（可選）

**想法**：一個隱藏頁 `/secret` 列出所有彩蛋（但不顯示觸發方式）。

**內容：**
```
// Easter eggs discovered
$ ls ./secrets

[✓] console.greeting
[✓] konami.glitch
[✓] logo.liquify
[✓] tapi.idle
[?] ???
[?] ???
[?] ???
[?] ???

$ hint: some require patience, others require curiosity.
```

使用者進站會偷偷記錄他們觸發過哪些（localStorage），這頁顯示 ✓ / ?。

**驗收：**
- [ ] localStorage 正確記錄已觸發彩蛋
- [ ] 頁面根據記錄顯示狀態
- [ ] Command Palette 加 `secrets` 指令

---

## Week 7：/sudo 3D 致敬空間

### Goal
做出你作品集的「靈魂彩蛋」：`/sudo` 致敬版 3D 空間。一個場景、滑鼠控制、可互動物件。

這一整週都在這一個頁面，因為它是**整個 v2 最具傳播力的功能**。

---

### Task 7.1：概念與場景設計

**場景設定：** 一個漂浮在黑色虛空中的「終端機房間」——或更浪漫地，**一張漂浮桌面**。

**場景構成（低 poly、符合終端機美學）：**

```
                  [star particles / 極 subtle]
                  
                    ┌──────────────────┐
                    │                  │
                    │   CRT Monitor    │  ← 顯示你的資訊
                    │   [glowing]      │
                    │                  │
                    └──────────────────┘
                    
                  ┌─┐  ┌───┐  ┌──┐
                  │K│  │   │  │  │   ← 可點擊物件群
                  │E│  │Bk │  │Cd│
                  │Y│  │   │  │  │
                  └─┘  └───┘  └──┘
                  
                ═══════════════════  ← 桌面（低 poly plane）
                      ↕ floating
```

**可互動物件清單：**
1. **CRT 螢幕** — 顯示 `$ whoami` 並循環你的角色文字
2. **鍵盤** — hover 時每顆鍵輕微按下、點擊某顆鍵會跳訊息
3. **書本堆** — 上面有「Refactoring」「You Don't Know JS」等書脊，點擊連到書本心得（可選）
4. **咖啡杯** — 熱氣動畫（SVG 或 shader）
5. **TAPI 小狗** — 坐在桌上（呼應首頁彩蛋）
6. **黑膠唱片** — 旋轉中（呼應 /play/vinyl）
7. **手機** — 螢幕上有 DailyVal 圖示（呼應 /work/dailyval）
8. **一本闔上的筆記本** — 寫著「Shu's Diary」（點擊 → 去 /blog 或回彈表示「裡面很醜」）

**這個空間本身就是作品集的地圖。**

---

### Task 7.2：技術架構

**檔案結構：**
```
/app/sudo/page.tsx
/components/3d/sudo
  SudoScene.tsx           # 主場景
  DeskSurface.tsx         # 桌面
  CRTMonitor.tsx          # 螢幕 + 顯示邏輯
  Keyboard.tsx            # 鍵盤 + 互動
  Vinyl3D.tsx             # 3D 版黑膠
  TapiOnDesk.tsx          # 坐著的 TAPI
  InteractiveObject.tsx   # 通用互動物件包裝
  Tooltip3D.tsx           # 3D 空間中的 tooltip
  CameraController.tsx    # 滑鼠跟隨攝影機
```

**相機控制（致敬版的關鍵）：**

不用 WASD。而是**滑鼠驅動 + 滾輪 zoom**：
- 滑鼠位置影響相機偏移（像看 3D 盒子內部）
- 滾輪：放大縮小（有 min/max）
- 拖曳：繞 Y 軸旋轉場景（不是相機飛行）
- 符合 `CLAUDE.md` 的「subtle」原則

**使用 Drei 提供的工具：**
```tsx
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei'

<OrbitControls 
  enablePan={false}
  minDistance={5}
  maxDistance={15}
  minPolarAngle={Math.PI / 6}
  maxPolarAngle={Math.PI / 2}
  enableDamping
  dampingFactor={0.08}
/>
```

---

### Task 7.3：光源與氛圍

**光源設計（致敬版：簡單但有氣氛）：**

```tsx
<ambientLight intensity={0.2} />

{/* CRT 螢幕自發光照亮場景 */}
<pointLight 
  position={[0, 2, 0]} 
  intensity={2} 
  color="#00D97E"  // 終端機綠
  distance={8}
/>

{/* Key light（右上） */}
<directionalLight 
  position={[5, 8, 5]} 
  intensity={0.4}
  color="#ffffff"
/>

{/* Rim light（後方） */}
<pointLight 
  position={[-3, 4, -5]} 
  intensity={0.8} 
  color="#00D97E"
/>
```

**後製（可選，如果效能允許）：**
- `@react-three/postprocessing` 加 Bloom（讓 CRT 發光）
- 輕微 chromatic aberration
- Vignette

**Fog（增加深度）：**
```tsx
<fog attach="fog" args={['#0a0a0a', 8, 20]} />
```

---

### Task 7.4：互動物件系統

**通用 `<InteractiveObject>` 包裝：**

```tsx
type InteractiveObjectProps = {
  position: [number, number, number]
  label: string              // hover 時顯示
  onSelect?: () => void      // 點擊行為
  children: ReactNode
}

export function InteractiveObject({ position, label, onSelect, children }: InteractiveObjectProps) {
  const [hovered, setHovered] = useState(false)
  const meshRef = useRef<Mesh>(null!)
  
  // hover 時微微放大（符合 subtle 原則）
  useFrame(() => {
    if (!meshRef.current) return
    const target = hovered ? 1.05 : 1
    meshRef.current.scale.lerp(new Vector3(target, target, target), 0.1)
  })
  
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = '' }}
        onClick={(e) => { e.stopPropagation(); onSelect?.() }}
      >
        {children}
      </mesh>
      {hovered && <Tooltip3D position={[0, 1, 0]}>{label}</Tooltip3D>}
    </group>
  )
}
```

**互動流程：**
- Hover：物件微微放大（1.05）+ 顯示 tooltip
- Click：觸發對應行為（導航、顯示訊息、開啟 modal）
- 所有過渡用 `lerp`，符合 subtle 動畫規則

---

### Task 7.5：CRT 螢幕內容

**螢幕上顯示什麼？** 這是細節大於一切的地方。

**內容輪播（每 4 秒切換）：**
```
$ whoami
> Frontend engineer who designs.
> Based in Taipei.
> Currently at Relianz.

...

$ cat passions.txt
> Web animations.
> 3D graphics.
> Design systems.
> Collectible blind boxes.

...

$ ls /things-i-love
> TAPI (poodle-maltese)
> Streaming on Twitch
> Building Discord communities

...

$ contact --help
> email    : shuyuan010829@gmail.com
> github   : SHUSHU010829
> linkedin : shuyuanchuang
> twitch   : [your_handle]
```

**技術實作：**
- 用 Drei 的 `<Html>` 元件把 DOM 嵌入 3D 空間
- 或用 Canvas texture 動態繪製（更效能、更硬核）

我建議**用 `<Html>` + mask**，實作簡單而且可以直接用 React 處理文字動畫。

---

### Task 7.6：入口與引導

**如何讓訪客發現 `/sudo`？**

1. **Command Palette** 藏 `sudo` 指令（hidden group）
2. **網址列** 直接輸入 `shuyuan.tw/sudo`
3. **首頁 console** 提示：「try typing sudo in the command palette」
4. **`/secret` 彩蛋頁** 提到 `/sudo` 存在

**進入動畫：**
- 黑畫面開始
- 顯示 `$ sudo enter_space/`
- 打字效果 1 秒
- Enter 提示 1 秒
- Fade 進場景 1 秒
- 總共 3 秒建立儀式感

**離開：**
- ESC 鍵：直接回首頁（有淡出）
- 場景左上角有 `[esc] exit` 提示

---

### Task 7.7：效能與 Mobile 策略

**桌面（主要目標）：**
- 60fps on MacBook M1+
- 30fps on 一般 Intel 筆電
- bundle：獨立 chunk，不影響主站

**Mobile：**
- 降級版：顯示靜態 isometric 插畫（SVG 版本的桌面場景）
- 或：完全不提供（「請在桌面裝置訪問」提示）
- **我建議降級版**，因為截圖還是美

**Loading 體驗：**
- 進入 `/sudo` 後先顯示終端機 loading（本來就符合主軋）
- `$ loading assets...`
- `$ initializing scene...`
- `$ ready.`
- 最長不超過 3 秒

**驗收：**
- [ ] 桌面流暢運作（60fps 或接近）
- [ ] 所有互動物件可 hover + click
- [ ] CRT 內容輪播正確
- [ ] ESC 可離開
- [ ] Mobile 有 fallback
- [ ] 主站 bundle 未被影響
- [ ] Lighthouse 整體仍 >= 90

---

## Week 8：/stream 頁 + /about + 收尾發佈

### Goal
完成剩下的頁面（`/stream`、`/about`），整合所有功能，準備 public launch。

---

### Task 8.1：/stream 頁 — Twitch / Discord 串接

**目的**：把你的社群經營與作品集綁在一起，讓訪客看到「這個人不只會寫 code」。

**資料來源：**
- Twitch：[Twitch API](https://dev.twitch.tv/docs/api) — 需要 Client ID + OAuth token
- Discord：[Discord Widget API](https://discord.com/developers/docs/resources/guild#get-guild-widget) — 簡單方案，只要啟用 Widget 就有 public JSON

**頁面結構：**

```
$ cd /stream

// Currently
[即時狀態 badge]
  ● LIVE on Twitch - Playing Valorant     [watch now]
  or
  ○ Offline - Next stream: Tuesday 8pm

// Twitch
- 頻道介紹（2-3 段）
- 直播類型（Chatting / Gaming / Sometimes coding）
- 最近的 VOD（選擇性 embed）
- 訂閱 CTA

// Discord community
- 社群規模：[即時成員數] members online of [total]
- 主題介紹
- 你打造的系統（self-role、Threads bot、song queue）
- 加入連結

// Tools I built for streaming
- Livestream Overlay → /play/overlay
- Vinyl component → /play/vinyl
- Threads Discord bot → /play/discord-bot
- (這些連到 /play 裡的實驗頁)
```

**關鍵技術：**

1. **Twitch 即時狀態**（`/app/api/twitch/route.ts`）
   ```tsx
   export const revalidate = 60 // 60 秒快取
   
   export async function GET() {
     const response = await fetch(
       `https://api.twitch.tv/helix/streams?user_login=YOUR_HANDLE`,
       {
         headers: {
           'Client-ID': process.env.TWITCH_CLIENT_ID!,
           'Authorization': `Bearer ${await getAppAccessToken()}`,
         },
       }
     )
     const data = await response.json()
     return Response.json({ isLive: data.data.length > 0, stream: data.data[0] })
   }
   ```

2. **Discord 成員數**（直接 client fetch）
   ```tsx
   const res = await fetch(`https://discord.com/api/guilds/${GUILD_ID}/widget.json`)
   const { presence_count, members } = await res.json()
   ```

3. **環境變數：**
   ```
   TWITCH_CLIENT_ID=
   TWITCH_CLIENT_SECRET=
   DISCORD_GUILD_ID=
   DISCORD_INVITE_URL=
   ```

**UI 設計細節：**
- LIVE badge 用 `--color-accent` + 脈動動畫
- 成員數用跳動數字效果（Motion `animate={{ opacity: [0, 1] }}` + key）
- Discord 線上成員頭像（widget.json 裡有）排成一列
- 所有資料都是 server component 先抓 + client 每分鐘 revalidate

**驗收：**
- [ ] Twitch LIVE 狀態即時顯示
- [ ] Discord 成員數正確
- [ ] API 錯誤有 fallback（「無法載入，請直接前往」+ 連結）
- [ ] 環境變數有在 Vercel 設定

---

### Task 8.2：/about 頁

**這一頁不要寫成履歷**，要寫成「為什麼你會想認識這個人」。

**結構：**

```
$ cat about.md

# The Story
（3-4 段敘事）
- 為什麼從 iOS 轉前端
- 為什麼設計與工程並行
- 這段經歷給你什麼視角

# Now                    ← 呼應 nownownow.com 的概念
- What I'm building
- What I'm learning  
- What I'm listening to
（這區塊每月更新）

# How I work
- 工作風格（大方向、獨立、愛追問 why）
- 溝通偏好（非同步 > 會議）
- 對技術的看法（稍微 opinionated）
- 對設計的看法

# Toolbox
（用 grid + logos，可點擊）
Core       : React, TypeScript, Next.js, Tailwind
Backend    : Go (learning), Node.js
Mobile     : SwiftUI (legacy)
Design     : Figma, after-effects basics
Tools      : Claude Code, Ghostty, tmux

# Beyond code
- TAPI：我的狗（可放幾張照片）
- Twitch 直播
- Discord 社群
- 盲盒收藏
- 其他興趣

# Timeline
（簡單視覺化，可 Canvas 或純 CSS）
2020 - NCCU
2022 - iOS internship @ SoftMobile
2023 - Frontend @ Relianz
2025 - Part-time @ DailyVal
2026 - ?

$ _
```

**互動元素：**
- Timeline 滾動驅動（subtle parallax）
- Toolbox logo hover 有 subtle 3D 傾斜（CSS transform，不用 R3F）
- 「Now」區塊有「last updated」時間戳

**驗收：**
- [ ] 敘事流暢、第一人稱、有溫度
- [ ] 所有 section 有內容（不要空的標題）
- [ ] Mobile 可讀
- [ ] 呼應其他頁面（連到 /stream、/work 等）

---

### Task 8.3：404 頁互動

**不要用 Next.js 預設。**

**概念：** 404 數字可以被拖曳、互相碰撞、丟出畫面。

**技術：**
- `@react-three/rapier`（物理引擎）
- 3 個球體當作 4、0、4 的數字
- 可拖曳（pointer events）
- 重力 + 反彈
- 底部 text：`> page not found. maybe try:`
- 下方有「回首頁」`cd /` 按鈕

**或者更輕量版本：**
- 純 2D、Matter.js 物理
- 拖曳 SVG 的 404 數字
- 效能好、效果 80 分

**我建議用 2D 版本**，因為 Week 7 已經用 R3F，這裡給效能一點空間。

**驗收：**
- [ ] `/any-random-url` 進到 404 頁
- [ ] 數字可拖曳
- [ ] 有重力與碰撞
- [ ] 有「cd /」回首頁的提示

---

### Task 8.4：SEO 完整化

**已在 Week 4 做的基礎上補強：**

1. **動態 OG image**（用 `@vercel/og`）
   ```tsx
   // app/work/[slug]/opengraph-image.tsx
   export default async function Image({ params }: { params: { slug: string } }) {
     const project = await getProject(params.slug)
     return new ImageResponse(
       <div style={{
         background: '#0a0a0a',
         color: '#fafafa',
         fontFamily: 'monospace',
         display: 'flex',
         flexDirection: 'column',
         padding: 80,
         width: '100%',
         height: '100%',
       }}>
         <div style={{ color: '#00D97E', fontSize: 24 }}>$ cat {params.slug}.md</div>
         <div style={{ fontSize: 72, marginTop: 40 }}>{project.title}</div>
         <div style={{ fontSize: 28, marginTop: 20, opacity: 0.7 }}>{project.subtitle}</div>
       </div>,
       { width: 1200, height: 630 }
     )
   }
   ```

2. **sitemap.xml 與 robots.txt**（已在 Week 4）

3. **結構化資料（JSON-LD）**
   - 首頁加 `Person` schema
   - Case study 加 `Article` schema

---

### Task 8.5：Analytics 與監控

- Vercel Analytics 與 Speed Insights（已在 Week 4）
- **新增事件追蹤：**
  - Command Palette 使用（了解訪客有沒有發現）
  - 彩蛋觸發次數（TAPI、Konami、`/sudo`）
  - Case study 閱讀深度

**實作（`lib/analytics.ts`）：**
```tsx
import { track } from '@vercel/analytics'

export const events = {
  commandPaletteOpen: () => track('command_palette_open'),
  easterEggTriggered: (name: string) => track('easter_egg', { name }),
  sudoEntered: () => track('sudo_entered'),
} as const
```

---

### Task 8.6：內容審查 + 上線前 checklist

**全站內容檢查：**
- [ ] 所有中英混合處排版正確
- [ ] 沒有 lorem ipsum 殘留
- [ ] 所有外部連結正確
- [ ] 所有圖片有 alt
- [ ] 所有頁面有 metadata
- [ ] `/work`、`/play` 至少各 3 個項目
- [ ] `/about` 完整填寫
- [ ] `/stream` 串接正常
- [ ] Footer 資訊正確
- [ ] 404 頁運作

**技術檢查：**
- [ ] Lighthouse 所有頁面 >= 90
- [ ] 無 console 錯誤
- [ ] 無 TypeScript 錯誤
- [ ] Mobile 所有頁面無 overflow
- [ ] 鍵盤可完成主要流程
- [ ] Reduced motion 尊重
- [ ] 所有彩蛋可觸發
- [ ] Command Palette 在每頁可用

**發佈準備：**
- [ ] 備份現有 production
- [ ] 準備 announcement 文案（Twitter / Threads / Discord）
- [ ] 選定發佈時間（建議週三或週四晚上，GMT+8）
- [ ] 準備 1-2 張截圖（`/sudo` 場景、Command Palette）
- [ ] Domain DNS 確認
- [ ] SSL 正常

---

### Task 8.7：Launch 發文範本

**Twitter / Threads（英文）：**
```
Rebuilt my portfolio from scratch. 🖥️

What I wanted: feels like a terminal, works like a playground.

• Command Palette (⌘K)
• Easter eggs 
• A hidden 3D space (hint: sudo)

→ shuyuan.tw
```

**Threads / 噗浪（中文）：**
```
把作品集重寫了一次 🖥️

這次想要：像終端機、像 playground。

• Command Palette（⌘K 打開）
• 隱藏彩蛋（歡迎找找看）
• 一個 3D 密室（提示：sudo）

看看 → shuyuan.tw
```

**Discord 社群：**
- 正式一點、講技術細節
- 附上 `/sudo` 的互動 GIF
- 歡迎大家踩雷找 bug

---

## 不在 Week 5-8 範圍（留給未來）

- Blog 系統與第一篇文章（Week 9+）
- Guestbook（NextAuth + database）
- 多語言 i18n
- 第二批彩蛋（`rm -rf /`、Cmd+K 進階功能）
- 動態 OG image 進階客製化
- RSS feed
- Newsletter 訂閱

---

## 整體架構回顧（Week 1-8 完成後）

```
/                            ← 主頁（Hero + Experience + Projects + Command Palette）
/work                        ← 案例列表
  /work/relianz
  /work/dailyval
  /work/softmobile
/play                        ← 實驗區
  /play/vinyl
  /play/overlay
  /play/discord-bot
/about                       ← 關於我 + Timeline
/stream                      ← Twitch + Discord 整合
/sudo                        ← 3D 密室（彩蛋）
/secret                      ← 彩蛋清單（半隱藏）
/404                         ← 互動 404

彩蛋清單：
  ⌘K / `          → Command Palette
  ↑↑↓↓←→←→BA      → Konami glitch
  Long press logo → Liquify
  30s idle        → TAPI 出現
  Open DevTools   → 招募訊息
  type "sudo"     → 3D 空間
  type "tapi"     → 強制 TAPI
  ?????           → （留空間給未來）
```

---

## 給 Claude Code 的提醒

1. **Week 5-8 所有工作都仰賴 Week 1-4 的基礎**，開始前確認：
   - Command Palette 架構完整（要新增指令）
   - MDX 系統可用（/play 實驗頁需要）
   - 設計 token 完整

2. **彩蛋不要過度工程**：
   - Console 訊息、Konami code 都是幾十行 code 就能完成
   - 不要用大型狀態管理（redux、zustand）
   - 直接 `useState` + `useEffect` 解決

3. **3D 部分特別注意：**
   - 一律 dynamic import
   - 先做 Fallback UI 再做 3D
   - 模型檔案嚴格限制 < 200KB
   - 每做完一個 3D 元件都跑一次 Lighthouse

4. **遇到設計決策不確定**：
   - 顏色、動畫時長、間距 → 查 `CLAUDE.md`
   - 互動 UX → 參考 rauno.me
   - 3D 實作 → 參考 R3F 官方 journey 範例

5. **Commit 節奏**：
   - 每個 Task 至少一個 commit
   - 3D 相關的大改動分多個 commit（feat → tweak → polish）

6. **測試建議**：
   - 彩蛋要在 real user 環境測（Reduced motion on/off）
   - `/sudo` 在至少 3 種裝置測（你的 Mac、一台舊 PC、一支手機）

---

## 完成後的你

做完 Week 1-8，你的 shuyuan.tw 會是：

- ✅ **HR 友善**（專業終端機風格 + PDF 履歷）
- ✅ **工程主管加分**（Command Palette、完整 case study、技術深度明顯）
- ✅ **同業轉推點**（`/sudo` 3D、彩蛋、TAPI）
- ✅ **有個人品牌**（社群整合、About 的人味）
- ✅ **本身就是一個作品**（網站互動 + 3D 研究的直接證明）

這時候你要投的不是一般前端職位，而是選擇你要去的地方。