const translations = {
  zh: {
    metaTitle: "楊予慈 | 個人電子名片",
    brandName: "楊予慈",
    navAbout: "關於",
    navWork: "專長",
    navContact: "聯絡",
    heroEyebrow: "個人電子名片",
    heroName: "楊予慈",
    heroTitle: "吉他手 / 鼓手",
    heroDescription: "我帶你去我最愛的地方。",
    heroAction: "寄信給我",
    instagramLabel: "@4yn1qq",
    profileStatus: "樂團計畫",
    profileRole: "十七號出口",
    profileLocationLabel: "地點",
    profileLocation: "臺北，2026",
    profileEmailLabel: "信箱",
    profileStyleLabel: "風格",
    profileStyle: "Indie Rock / Dream Pop",
    profileStatusLabel: "狀態",
    profileBandStatus: "首張 Demo 製作中",
    aboutKicker: "About",
    aboutTitle: "在城市邊緣，把吉他和鼓聲留成出口。",
    aboutBody: "十七號出口是一個從臺北開始的樂團計畫，暫時用假資料記錄：吉他、鼓、低頻與一點點夜晚的噪音，寫給正在路上的人。",
    detailsKicker: "Details",
    detailOneLabel: "Instagram",
    detailTwoLabel: "Line ID",
    detailThreeLabel: "所在地",
    detailThreeValue: "臺北，2026",
    detailFourLabel: "樂團定位",
    detailFourValue: "吉他 / 鼓 / 現場演出",
    skillsKicker: "Specialties",
    skillsTitle: "把路口、夜車與心跳做成聲音。",
    skillOneTitle: "吉他聲線",
    skillOneBody: "乾淨刷弦、延遲音牆與簡單旋律，做出像夜晚街燈一樣的段落。",
    skillTwoTitle: "鼓組節奏",
    skillTwoBody: "穩定、直接、有呼吸感的鼓點，讓歌曲可以往前走，也可以突然停下來。",
    skillThreeTitle: "現場企劃",
    skillThreeBody: "小型演出、練團 Demo 與視覺紀錄，先把十七號出口慢慢做成真的地方。",
    contactKicker: "Contact",
    contactTitle: "有想一起整理成形的企劃嗎？",
    contactAction: "hello@4yn1qq.studio",
    footerText: "© 2026 楊予慈。以簡約、柔和與清楚為核心。"
  },
  en: {
    metaTitle: "Yang Yu Tzu | Digital Name Card",
    brandName: "Yang Yu Tzu",
    navAbout: "About",
    navWork: "Skills",
    navContact: "Contact",
    heroEyebrow: "Digital Name Card",
    heroName: "Yang Yu Tzu",
    heroTitle: "Guitarist / Drummer",
    heroDescription: "Let me take you to my favorite place.",
    heroAction: "Email Me",
    instagramLabel: "@4yn1qq",
    profileStatus: "Band Project",
    profileRole: "十七號出口",
    profileLocationLabel: "Location",
    profileLocation: "Taipei, 2026",
    profileEmailLabel: "Email",
    profileStyleLabel: "Style",
    profileStyle: "Indie Rock / Dream Pop",
    profileStatusLabel: "Status",
    profileBandStatus: "First demo in progress",
    aboutKicker: "About",
    aboutTitle: "Guitar and drums as an exit on the edge of the city.",
    aboutBody: "十七號出口 is a band project starting in Taipei. Placeholder notes for now: guitar, drums, low end, and a little night noise for people still on the road.",
    detailsKicker: "Details",
    detailOneLabel: "Instagram",
    detailTwoLabel: "Line ID",
    detailThreeLabel: "Based in",
    detailThreeValue: "Taipei, 2026",
    detailFourLabel: "Band Role",
    detailFourValue: "Guitar / Drums / Live Sets",
    skillsKicker: "Specialties",
    skillsTitle: "Turning exits, night rides, and heartbeats into sound.",
    skillOneTitle: "Guitar Lines",
    skillOneBody: "Clean strums, delayed walls, and simple melodies shaped like streetlights at night.",
    skillTwoTitle: "Drum Pulse",
    skillTwoBody: "Steady, direct, breathable grooves that let songs move forward or stop suddenly.",
    skillThreeTitle: "Live Plans",
    skillThreeBody: "Small shows, rehearsal demos, and visual notes while 十七號出口 slowly becomes a real place.",
    contactKicker: "Contact",
    contactTitle: "Have a project that needs a clearer shape?",
    contactAction: "hello@4yn1qq.studio",
    footerText: "© 2026 Yang Yu Tzu. Built around clarity, softness, and simplicity."
  }
};

const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const langToggle = document.querySelector("#langToggle");
const translatableNodes = document.querySelectorAll("[data-i18n]");

let currentLang = localStorage.getItem("card-lang") || "zh";
let currentTheme = localStorage.getItem("card-theme") || "light";

function applyLanguage(lang, animate = true) {
  currentLang = lang;
  root.lang = lang === "zh" ? "zh-Hant" : "en";
  langToggle.textContent = lang === "zh" ? "EN" : "中";

  translatableNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[lang][key];

    if (value) {
      node.textContent = value;
    }
  });

  document.title = translations[lang].metaTitle;
  localStorage.setItem("card-lang", lang);

  if (animate && window.gsap) {
    gsap.fromTo(
      "[data-i18n]",
      { y: 8, opacity: 0.45 },
      { y: 0, opacity: 1, duration: 0.42, ease: "power2.out", stagger: 0.012 }
    );
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("card-theme", theme);
}

function initMotion() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((node) => {
      node.style.opacity = "1";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".topbar", {
    y: -22,
    opacity: 0,
    duration: 0.75,
    ease: "power3.out"
  });

  gsap.utils.toArray(".reveal").forEach((item, index) => {
    gsap.fromTo(
      item,
      { y: 34, opacity: 0, filter: "blur(8px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.85,
        delay: index < 2 ? index * 0.12 : 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 86%",
          once: true
        }
      }
    );
  });
}

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "light" ? "dark" : "light");

  if (window.gsap) {
    gsap.fromTo("body", { opacity: 0.92 }, { opacity: 1, duration: 0.28, ease: "power2.out" });
  }
});

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
});

applyTheme(currentTheme);
applyLanguage(currentLang, false);
window.addEventListener("load", initMotion);
