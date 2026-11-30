/**
 * English UI copy. This file defines the dictionary shape —
 * every other locale must satisfy `Dictionary`.
 *
 * Values must stay JSON-serializable: the dictionary is passed from
 * Server Components to the client `LocaleProvider`. Use `{token}`
 * placeholders + `formatMessage()` instead of functions.
 */
export const en = {
  meta: {
    description: "Frontend Engineer (UI/UX) — shuyuan.tw",
    ogLocale: "en_US",
    about: {
      description:
        "Frontend engineer building at the intersection of design and code. Based in Taipei.",
      ogDescription:
        "Frontend engineer building at the intersection of design and code.",
    },
  },
  nav: {
    resumeLabel: "$ cat resume.pdf",
    resumeAria: "Download resume PDF",
    resumeHref: "/resume.pdf",
    resumeFileName: "shuyuan-chuang-resume.pdf",
    openPalette: "Open command palette",
  },
  language: {
    /** Short label shown on the toggle for each locale */
    short: { en: "EN", "zh-TW": "中" },
    /** Accessible label for the toggle, describing the switch target */
    switchTo: "Switch language to 繁體中文",
    groupLabel: "Language",
  },
  hero: {
    subtitle: "Frontend Engineer (UI/UX)",
    replayTitle: "Click to replay",
    replayAria: "shu/dev — click to replay animation",
    hintBefore: "Press",
    hintAfter: "to open CLI",
    hintAria: "Press backtick to open CLI",
  },
  sections: {
    overview: "Overview",
    socialLinks: "Social Links",
    about: "About",
    experience: "Experience",
  },
  overview: {
    position: "$ Position",
    location: "$ Location",
    portfolio: "$ Portfolio",
    email: "$ Email Address",
    localTime: "$ Local Time",
    sameTime: "// same time",
    ahead: "// {hours}h ahead",
    behind: "// {hours}h behind",
  },
  experience: {
    present: "now",
    toggleDetails: "Toggle details",
    logoAlt: "{company} logo",
  },
  about: {
    prompt: "cat about.md",
    headings: {
      story: "// story",
      now: "// now",
      howIWork: "// how i work",
      toolbox: "// toolbox",
      beyondCode: "// beyond code",
      timeline: "// timeline",
      seeAlso: "// see also",
    },
    story: [
      "I studied Information Engineering at Feng Chia University and spent most of it in the iOS Club — as vice president running its community and events, and as a TA teaching SwiftUI basics. That's where I learned to think about interfaces at the component level.",
      "My first frontend role was a year-long internship at SoftMobile, building React and React Native interfaces; it ended with a full-time offer. Then I joined Relianz as the only frontend engineer on a two-person team, building two B2B SaaS products from 0 to 1 that have served 600+ business clients.",
      "The role grew past frontend: I design the product UI, shape new products with the CEO, write the specs the backend builds from, and built the subscription payment backend myself in Go. Design and engineering aren't separate disciplines for me — they're one loop.",
    ],
    /** Last story paragraph, split around the inline DailyVal link */
    storySideProject: {
      before: "On the side I build the web for ",
      link: "DailyVal",
      after:
        ", a Valorant iOS app with 1M+ downloads, plus community tools like a Discord bot and Twitch overlays. Currently based in Taipei. Open to remote-first roles and interesting problems.",
    },
    nowUpdated: "last updated: {date}",
    now: [
      "Building this portfolio — v2, shipped 2026",
      "Studying WebGL + Three.js patterns (hence the /sudo room)",
      "Reading: Designing Data-Intensive Applications",
      "Listening: a lot of lo-fi and city pop",
    ],
    howIWork: [
      {
        label: "Design first",
        desc: "I prototype in Figma before writing a single line. Implementation should be boring.",
      },
      {
        label: "Measure twice",
        desc: "Performance is a feature. Bundle size, LCP, CLS — these get checked, not assumed.",
      },
      {
        label: "Accessibility as default",
        desc: "Not an afterthought. Every component I ship is keyboard-navigable and screen-reader friendly.",
      },
      {
        label: "Show, not tell",
        desc: "This site is the argument. The code is public. The decisions are in the commit messages.",
      },
    ],
    beyondCode: [
      { icon: "🎮", text: "Valorant — peaked Diamond, currently Iron (long story)" },
      { icon: "🎵", text: "Lo-fi, city pop, and anything in 432Hz" },
      { icon: "☕", text: "Specialty coffee — light roast, pour-over" },
      { icon: "🐕", text: "Dog dad (that's Tapi — try the idle easter egg)" },
    ],
    timeline: [
      {
        year: "2019",
        label: "Feng Chia University",
        desc: "Started B.S. in Information Engineering and Computer Science.",
      },
      {
        year: "2020",
        label: "iOS Club",
        desc: "Vice President & Social Media Manager. Community reach 13,000+, events with 300+ participants.",
      },
      {
        year: "2022",
        label: "SoftMobile",
        href: "/work/softmobile",
        desc: "Frontend intern. React + React Native; offered a full-time position at the end.",
      },
      {
        year: "2023",
        label: "Relianz",
        href: "/work/relianz",
        desc: "Sole frontend engineer. Two B2B SaaS products from 0 to 1, 600+ business clients.",
      },
      {
        year: "2025",
        label: "DailyVal",
        href: "/work/dailyval",
        desc: "Sole web engineer for a 1M+ download Valorant iOS app. Apple CloudKit meets Next.js.",
      },
      {
        year: "2026",
        label: "?",
        desc: "Next chapter. Open to interesting problems.",
      },
    ],
    sectionLabels: {
      story: "Story",
      now: "Now",
      howIWork: "How I work",
      toolbox: "Toolbox",
      beyondCode: "Beyond code",
      timeline: "Timeline",
      seeAlso: "Links out",
    },
  },
  palette: {
    switchLanguage: {
      label: "$ export LANG=zh_TW.UTF-8",
      description: "切換為繁體中文",
    },
  },
};

type DeepString<T> = T extends undefined
  ? undefined
  : T extends string
    ? string
    : T extends readonly (infer U)[]
      ? DeepString<U>[]
      : { [K in keyof T]: DeepString<T[K]> };

/** Shape every locale dictionary must satisfy (values widened to `string`) */
export type Dictionary = DeepString<typeof en>;
