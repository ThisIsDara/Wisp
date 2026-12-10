/* ---------- reveal on scroll ---------- */

const io = new IntersectionObserver(
  (es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- language ---------- */

// English stays in the markup so the page is complete without JavaScript.
// Every entry below replaces the element carrying the matching data-i18n key;
// the English value is cached first and restored when switching back.
const faCopy = {
  docTitle: 'wisp | لانچر فوری برنامه برای ویندوز',
  docDescription:
    'wisp یک لانچر فوری برنامه برای ویندوز ۱۰/۱۱ است. Alt+Space را فشار دهید، چند حرف تایپ کنید و Enter بزنید.',
  navPrimary: 'اصلی',
  navFeatures: 'امکانات',
  navShortcuts: 'میانبرها',
  navBackAria: 'همهٔ پروژه‌ها',
  navBack: 'پروژه‌ها',
  navSupportTitle: 'حمایت از من',
  navSupport: 'حمایت',
  navDownload: 'دانلود',
  heroBadge: 'رایگان · متن‌باز · ویندوز ۱۰/۱۱',
  heroTitle: 'لانچر فوری برنامه<br>برای <span class="accent">ویندوز</span>',
  heroLede:
    'هر جا <span class="keys" dir="ltr"><span class="key">Alt</span>+<span class="key">Space</span></span> را فشار دهید (حتی در بازی‌های تمام‌صفحه)، چند حرف تایپ کنید و Enter بزنید. wisp پیش از آن‌که به آن فکر کنید ناپدید می‌شود.',
  heroDownload: 'دانلود wisp-setup.exe',
  heroGithub: 'مشاهده در GitHub',
  heroNote: 'نصب برای هر کاربر · بدون ادمین · بدون تلمتری',
  shotAlt: 'wisp در حال باز شدن فوری و اجرای یک برنامه',
  statHotkey: 'کلید میانبر برای باز کردن',
  statMotion: 'انیمیشن',
  statSetup: 'زمان راه‌اندازی',
  openTitle: 'متن‌باز، GPLv3',
  openSub: 'Qt 6.11.1، C++، CMake، NSIS. همه‌چیز روی GitHub.',
  openSource: 'مشاهدهٔ سورس در GitHub',
  openBug: 'گزارش باگ',
  featuresTitle: 'هر چیزی که لازم دارید،<br>هیچ چیزی که ندارید',
  featuresSub: 'ساخته‌شده حول یک حرکت: فشار دهید، تایپ کنید، اجرا کنید.',
  card1Alt: 'ستاره زدن یک نتیجه به‌عنوان مورد دلخواه در wisp',
  card1Title: 'موارد دلخواه',
  card1Text:
    'هر نتیجه‌ای را ستاره بزنید تا سنجاق شود. wisp روی تب موارد دلخواه باز می‌شود؛ چیزهایی که واقعاً استفاده می‌کنید، فقط با یک بار فشردن کلید در دسترس‌اند.',
  card2Alt: 'پنجرهٔ تنظیمات wisp',
  card2Title: 'تنظیمات',
  card2Text:
    'کلید میانبر را تغییر دهید، رنگ لهجه را انتخاب کنید، پوشه‌های اسکن را برگزینید و اجرای خودکار برای هر کاربر را روشن یا خاموش کنید.',
  card3Alt: 'ظاهر و حس wisp',
  card3Title: 'ظاهر و حس',
  card3Text:
    'پس‌زمینهٔ آکریلیک، خطوط نئونی و انیمیشن‌های 60fps. همان‌قدر نرم که باز می‌شود، بسته می‌شود.',
  card4Title: 'به شکل‌دهی wisp کمک کنید',
  card4Text:
    'بازخوردتان ارزشمند است. باگی پیدا کرده‌اید، ایده‌ای دارید یا فقط می‌خواهید چیزی بگویید؟ یک ایشو در GitHub باز کنید.',
  card4Bug: 'گزارش باگ',
  card4Feedback: 'ارسال بازخورد',
  card4Feature: 'درخواست قابلیت',
  shortTitle: 'کلید، نه کلیک',
  shortSub: 'همان چند میانبری که واقعاً استفاده می‌کنید.',
  keyOpen: 'باز/بستن لانچر',
  keyLaunch: 'اجرای نتیجهٔ انتخاب‌شده',
  keyNavigate: 'پیمایش نتایج',
  keyJump: 'پرش به اولین/آخرین نتیجه',
  keyReveal: 'نمایش فایل در Explorer',
  keyElevate: 'اجرای با دسترسی مدیر',
  supportTitle: 'Wisp رایگان و متن‌باز است',
  supportSub: 'اگر در وقتتان صرفه‌جویی می‌کند، می‌توانید برای نسخهٔ بعدی کمک کنید.',
  supportMe: 'حمایت از من',
  sponsor: 'حمایت مالی در GitHub',
  footAll: 'همهٔ پروژه‌ها',
  footReleases: 'نسخه‌ها',
  footSource: 'سورس',
  footIssues: 'ایشوها',
  footContact: 'تماس',
  footLegal: 'GPLv3 · Qt تحت LGPLv3. فایل THIRD-PARTY-NOTICES.txt در مخزن را ببینید',
};

const langNodes = Array.from(document.querySelectorAll("[data-i18n]"), (el) => ({
  el,
  key: el.dataset.i18n,
  en: el.innerHTML,
}));

const langAttrs = [];
for (const el of document.querySelectorAll("[data-i18n-attr]")) {
  for (const spec of el.dataset.i18nAttr.split(",")) {
    const [attr, key] = spec.split(":");
    langAttrs.push({ el, attr, key, en: el.getAttribute(attr) });
  }
}

const metaDescription = document.querySelector('meta[name="description"]');
const enTitle = document.title;
const enDescription = metaDescription ? metaDescription.content : "";

function applyLanguage(lang) {
  const fa = lang === "fa";
  const root = document.documentElement;
  root.lang = fa ? "fa" : "en";
  root.dir = fa ? "rtl" : "ltr";

  for (const { el, key, en } of langNodes) {
    el.innerHTML = fa && faCopy[key] !== undefined ? faCopy[key] : en;
  }

  for (const { el, attr, key, en } of langAttrs) {
    el.setAttribute(attr, fa && faCopy[key] !== undefined ? faCopy[key] : en);
  }

  document.title = fa && faCopy.docTitle ? faCopy.docTitle : enTitle;
  if (metaDescription) {
    metaDescription.content = fa && faCopy.docDescription ? faCopy.docDescription : enDescription;
  }

  const toggle = document.querySelector("[data-lang-toggle]");
  if (toggle) {
    const label = toggle.querySelector(".lang__label");
    if (label) label.textContent = fa ? "EN" : "فا";
    toggle.setAttribute("lang", fa ? "en" : "fa");
    toggle.setAttribute("aria-label", fa ? "تغییر به انگلیسی" : "Switch to Farsi");
    toggle.setAttribute("title", fa ? "نمایش این سایت به انگلیسی" : "Show this site in Farsi");
  }
}

let savedLanguage = null;
try {
  const param = new URLSearchParams(location.search).get("lang");
  savedLanguage = param || localStorage.getItem("site-lang");
  if (param === "fa" || param === "en") localStorage.setItem("site-lang", param);
} catch (e) {}

const initialLanguage = savedLanguage === "fa" ? "fa" : "en";
applyLanguage(initialLanguage);

const languageToggle = document.querySelector("[data-lang-toggle]");
if (languageToggle) {
  languageToggle.addEventListener("click", () => {
    const next = document.documentElement.lang === "fa" ? "en" : "fa";
    applyLanguage(next);
    try {
      localStorage.setItem("site-lang", next);
    } catch (e) {}
  });
}
