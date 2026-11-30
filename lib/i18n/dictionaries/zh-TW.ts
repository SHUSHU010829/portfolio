import type { Dictionary } from "./en";

/** Traditional Chinese UI copy. Must mirror the shape of `en.ts`. */
export const zhTW: Dictionary = {
  meta: {
    description: "前端工程師（UI/UX）— shuyuan.tw",
    ogLocale: "zh_TW",
    about: {
      description: "在設計與程式交會處工作的前端工程師，現居台北。",
      ogDescription: "在設計與程式交會處工作的前端工程師。",
    },
  },
  nav: {
    resumeLabel: "$ cat resume.zh.pdf",
    resumeAria: "下載履歷 PDF",
    resumeHref: "/resume-zh.pdf",
    resumeFileName: "shuyuan-chuang-resume-zh.pdf",
    openPalette: "開啟指令面板",
  },
  language: {
    short: { en: "EN", "zh-TW": "中" },
    switchTo: "切換語言為 English",
    groupLabel: "語言",
  },
  hero: {
    subtitle: "前端工程師（UI/UX）",
    replayTitle: "點擊重播",
    replayAria: "shu/dev — 點擊重播動畫",
    hintBefore: "按下",
    hintAfter: "開啟 CLI",
    hintAria: "按下反引號鍵開啟 CLI",
  },
  sections: {
    overview: "概覽",
    socialLinks: "社群連結",
    about: "關於",
    experience: "工作經歷",
  },
  overview: {
    position: "$ 職稱",
    location: "$ 所在地",
    portfolio: "$ 作品集",
    email: "$ 電子郵件",
    localTime: "$ 當地時間",
    sameTime: "// 與你同時區",
    ahead: "// 比你快 {hours} 小時",
    behind: "// 比你慢 {hours} 小時",
  },
  experience: {
    present: "至今",
    toggleDetails: "展開／收合詳細內容",
    logoAlt: "{company} 標誌",
  },
  about: {
    prompt: "cat about.zh.md",
    headings: {
      story: "// 故事",
      now: "// 現在",
      howIWork: "// 工作方式",
      toolbox: "// 工具箱",
      beyondCode: "// 程式之外",
      timeline: "// 時間軸",
      seeAlso: "// 延伸閱讀",
    },
    story: [
      "我在逢甲大學資訊工程學系就讀，大學大半時間都待在 iOS Club——擔任副社長經營社群與活動，也當助教教 SwiftUI 入門。我就是在那裡學會以元件的角度思考介面。",
      "第一份前端工作是在精誠科技為期一年的實習，開發 React 與 React Native 介面，結束時獲得轉正職邀請。之後加入友信創新，在兩人工程團隊中擔任唯一的前端，從 0 到 1 打造兩套 B2B SaaS 產品，累計服務 600+ 家企業客戶。",
      "這份工作早已不只是前端：我設計產品介面、與執行長共同規劃新產品、撰寫交付後端的規格，也用 Go 獨立完成訂閱金流後端。對我來說，設計與工程不是兩門分開的學問，而是同一個循環。",
    ],
    storySideProject: {
      before: "工作之外，我負責 ",
      link: "DailyVal",
      after:
        " 的網頁端開發——一款百萬下載的 Valorant iOS App，也做 Discord 機器人、Twitch 直播疊加等社群工具。目前住在台北，歡迎遠端優先的職缺與有趣的問題。",
    },
    nowUpdated: "最後更新：{date}",
    now: [
      "打造這個作品集——v2，2026 年上線",
      "研究 WebGL 與 Three.js 的模式（所以才有 /sudo 房間）",
      "正在讀：《資料密集型應用系統設計》",
      "正在聽：大量 lo-fi 與 city pop",
    ],
    howIWork: [
      {
        label: "設計先行",
        desc: "寫下第一行程式之前，先在 Figma 做原型。實作應該是無聊的。",
      },
      {
        label: "量兩次再切",
        desc: "效能就是功能。Bundle size、LCP、CLS——都要實際檢查，而不是憑感覺。",
      },
      {
        label: "無障礙是預設值",
        desc: "不是事後補上。我交付的每個元件都能用鍵盤操作，也對螢幕閱讀器友善。",
      },
      {
        label: "用作品說話",
        desc: "這個網站本身就是論據。程式碼公開，決策都寫在 commit message 裡。",
      },
    ],
    beyondCode: [
      { icon: "🎮", text: "Valorant——最高打到鑽石，現在是鐵牌（說來話長）" },
      { icon: "🎵", text: "Lo-fi、city pop，以及任何 432Hz 的音樂" },
      { icon: "☕", text: "精品咖啡——淺焙、手沖" },
      { icon: "🐕", text: "狗爸爸（那是 Tapi——試試閒置彩蛋）" },
    ],
    timeline: [
      {
        year: "2019",
        label: "逢甲大學",
        desc: "就讀資訊工程學系。",
      },
      {
        year: "2020",
        label: "iOS Club",
        desc: "副社長兼社群經理。社群觸及 13,000+ 人，主辦 300+ 人參與的活動。",
      },
      {
        year: "2022",
        label: "精誠科技",
        href: "/work/softmobile",
        desc: "前端實習生。React + React Native，實習結束獲轉正職邀請。",
      },
      {
        year: "2023",
        label: "友信創新",
        href: "/work/relianz",
        desc: "唯一前端工程師。從 0 到 1 打造兩套 B2B SaaS 產品，服務 600+ 家企業客戶。",
      },
      {
        year: "2025",
        label: "DailyVal",
        href: "/work/dailyval",
        desc: "百萬下載 Valorant iOS App 的唯一網頁工程師。Apple CloudKit 遇上 Next.js。",
      },
      {
        year: "2026",
        label: "?",
        desc: "下一章。歡迎有趣的問題。",
      },
    ],
    sectionLabels: {
      story: "故事",
      now: "現在",
      howIWork: "工作方式",
      toolbox: "工具箱",
      beyondCode: "程式之外",
      timeline: "時間軸",
      seeAlso: "延伸連結",
    },
  },
  palette: {
    switchLanguage: {
      label: "$ export LANG=en_US.UTF-8",
      description: "Switch to English",
    },
  },
};
