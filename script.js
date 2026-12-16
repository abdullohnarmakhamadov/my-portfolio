const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const save = (key, value) => { try { localStorage.setItem(key, value); } catch (e) {} };
const load = (key) => { try { return localStorage.getItem(key); } catch (e) { return null; } };

/* ---------- LANGUAGE ----------
   English text lives in index.html. Uzbek text lives here. */
const uz = {
  "nav.about": "Men haqimda",
  "nav.experience": "Tajriba",
  "nav.teaching": "Darslar",
  "nav.certificates": "Sertifikatlar",
  "nav.skills": "Ko'nikmalar",
  "nav.contact": "Aloqa",
  "hero.chip": "O'QITUVCHI PORTFOLIOSI",
  "hero.role": "Ingliz tili o'qituvchisi • Maktab o'quvchisi",
  "hero.lead": "Men maktab o'quvchisiman va yarim stavkada General English fanidan dars beraman. O'quvchilarga gapirish, grammatika va so'z boyligini yaxshilashda hamda o'ziga ishonchini oshirishda yordam beraman. Til o'rganish amaliy, tushunarli va qiziqarli bo'lishi kerak, deb hisoblayman.",
  "hero.teaching": "Darslarim",
  "hero.contact": "Bog'lanish",
  "hero.years": "Yil tajriba",
  "hero.scroll": "Pastga",
  "facts.role": "Asosiy yo'nalish",
  "facts.roleV": "General English o'qituvchisi",
  "facts.certs": "Sertifikatlar",
  "facts.focus": "Darsda asosiy e'tibor",
  "facts.focusV": "Muloqot, grammatika va so'z boyligi",
  "about.title": "O'zi ham o'rganayotgan o'qituvchi",
  "about.h1": "Men kimman",
  "about.p1": "Men maktab o'quvchisiman va yarim stavkada General English fanidan dars beraman. Bir yarim yildan ortiq vaqt davomida o'quvchilarga gapirish, grammatika va so'z boyligini yaxshilashda hamda o'ziga ishonchini oshirishda yordam berib kelaman. Til o'rganish amaliy, tushunarli va qiziqarli bo'lishi kerak, deb hisoblayman.",
  "about.h2": "Darsga nima olib kelaman",
  "about.p2": "IELTS'dan 8.0 ball va Multilevel C1 sertifikatim bor. O'zimning til o'rganish tajribamni darsdagi amaliyot bilan birlashtirib, o'quvchilarni bosqichma-bosqich yetaklayman.",
  "exp.title": "O'qituvchilik tajribasi",
  "exp.job": "General English o'qituvchisi",
  "exp.type": "Yarim stavka",
  "exp.time": "1.5+ yil",
  "exp.text": "Turli darajadagi o'quvchilarga dars beraman. Asosiy e'tibor muloqot, grammatika va so'z boyligiga qaratiladi.",
  "teach.title": "Nimani va qanday o'rgataman",
  "teach.t1": "Gapirish va talaffuz",
  "teach.t2": "Amaliy grammatika",
  "teach.t3": "So'z boyligini oshirish",
  "teach.t4": "Tinglash va o'qish ko'nikmalari",
  "teach.approach": "Mening uslubim",
  "teach.approachV": "Qisqa tushuntirish, ko'p mashq va samimiy fikr-mulohaza. Shunda o'quvchilar ingliz tilidan har kuni ishonch bilan foydalanadi.",
  "cert.title": "Sertifikatlar va natijalar",
  "cert.ielts": "Umumiy ball",
  "cert.multi": "Yuqori daraja (CEFR)",
  "skills.title": "Darsda qo'llaydigan ko'nikmalarim",
  "skills.g1": "O'qitish",
  "skills.g2": "Odamlar bilan ishlash",
  "skills.g3": "Ingliz tili darajasi",
  "skills.s1": "Ingliz tilini o'qitish",
  "skills.s2": "Dars rejalashtirish",
  "skills.s3": "IELTS strategiyalari",
  "skills.s4": "Omma oldida nutq",
  "skills.s5": "Muloqot",
  "skills.s6": "Vaqtni boshqarish",
  "contact.title": "Men bilan ingliz tilini o'rganing",
  "contact.text": "Men bilan ingliz tilini o'rganmoqchimisiz yoki shunchaki salom bermoqchimisiz? Yozing:",
  "contact.open": "Profilni ochish",
  "contact.write": "Xat yozish",
  "footer.rights": "Barcha huquqlar himoyalangan.",
};

const labels = {
  en: { themeBtn: "Change theme", menuBtn: "Menu", copyBtn: "Copy email", toTop: "Back to top" },
  uz: { themeBtn: "Mavzuni o'zgartirish", menuBtn: "Menyu", copyBtn: "Emailni nusxalash", toTop: "Tepaga" },
};

// Splits a heading into words so they can slide in one by one
function splitWords(el, text) {
  el.setAttribute("aria-label", text);
  el.replaceChildren();
  text.split(" ").forEach((w, n) => {
    const outer = document.createElement("span");
    const inner = document.createElement("span");
    outer.className = "word";
    outer.setAttribute("aria-hidden", "true");
    inner.textContent = w;
    inner.style.setProperty("--d", n * 0.06 + "s");
    outer.append(inner);
    el.append(outer, " ");
  });
}

const translatable = [...document.querySelectorAll("[data-i18n]")].map((el) => ({ el, key: el.dataset.i18n, en: el.textContent }));

function setLang(lang) {
  root.lang = lang;
  translatable.forEach(({ el, key, en }) => {
    const text = lang === "uz" ? uz[key] || en : en;
    if ("split" in el.dataset) splitWords(el, text);
    else el.textContent = text;
  });
  Object.entries(labels[lang]).forEach(([id, text]) => $(id).setAttribute("aria-label", text));
  document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
}

document.querySelectorAll("[data-lang]").forEach((b) =>
  b.addEventListener("click", () => { setLang(b.dataset.lang); save("lang", b.dataset.lang); })
);
setLang(load("lang") === "uz" ? "uz" : "en");

/* ---------- THEME ---------- */
let particleColor = "";
function applyTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#0e0709" : "#faf6f6";
  particleColor = getComputedStyle(root).getPropertyValue("--particle").trim();
}
applyTheme(root.dataset.theme);
$("themeBtn").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  save("theme", next);
});

/* ---------- MENU ---------- */
const nav = $("nav");
const menuBtn = $("menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
document.addEventListener("click", (e) => { if (!e.target.closest(".header")) setMenu(false); });

/* ---------- SCROLL ---------- */
const links = [...nav.querySelectorAll("a")];
const sections = links.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $("progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $("bar").classList.toggle("stuck", scrollY > 20);
  $("toTop").classList.toggle("show", scrollY > 600);
  let current = -1;
  sections.forEach((s, n) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) current = n; });
  if (max > 0 && scrollY >= max - 4) current = sections.length - 1;
  links.forEach((a, n) => a.classList.toggle("active", n === current));
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

/* ---------- REVEAL ON SCROLL ---------- */
document.querySelectorAll(".grid").forEach((g) =>
  [...g.children].forEach((c, n) => c.style.setProperty("--d", n * 0.08 + "s"))
);
const seen = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    target.classList.add("in");
    setTimeout(() => target.classList.add("settled"), 1100);
    seen.unobserve(target);
  });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal, [data-split]").forEach((el) => seen.observe(el));

/* ---------- COUNTERS ---------- */
if (!calm) {
  document.querySelectorAll("[data-count]").forEach((el) => {
    const end = parseFloat(el.dataset.count);
    const start = performance.now() + 500;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / 1200));
      el.textContent = (end * (1 - Math.pow(1 - p, 3))).toFixed(1) + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------- MOUSE LIGHT ---------- */
if (matchMedia("(hover: hover)").matches && !calm) {
  addEventListener("pointermove", (e) => {
    const glow = $("cursorGlow");
    glow.style.opacity = 1;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    const card = e.target.closest?.(".spot");
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - box.left + "px");
    card.style.setProperty("--my", e.clientY - box.top + "px");
  }, { passive: true });
}

/* ---------- PARTICLES ---------- */
(() => {
  const canvas = $("particles");
  const ctx = canvas.getContext("2d");
  let w, h, dots = [], frame = 0;

  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(60, Math.round((w * h) / 18000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.2 + 0.6,
    }));
    if (calm) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((a, n) => {
      if (!calm) {
        a.x = (a.x + a.vx + w) % w;
        a.y = (a.y + a.vy + h) % h;
      }
      ctx.fillStyle = `rgba(${particleColor}, 0.7)`;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, 7);
      ctx.fill();
      for (let m = n + 1; m < dots.length; m++) {
        const b = dots[m];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > 120) continue;
        ctx.strokeStyle = `rgba(${particleColor}, ${0.28 * (1 - d / 120)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    });
  }

  function loop() { draw(); frame = requestAnimationFrame(loop); }

  resize();
  addEventListener("resize", () => { if (canvas.clientWidth !== w || canvas.clientHeight !== h) resize(); });
  // Animate only while the hero is on screen
  if (!calm) new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) loop();
  }).observe(canvas);
})();

/* ---------- COPY EMAIL, YEAR ---------- */
$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("abdullohnarmakhamadov@gmail.com");
    $("copyBtn").classList.add("done");
    setTimeout(() => $("copyBtn").classList.remove("done"), 1600);
  } catch (e) {}
});
$("year").textContent = new Date().getFullYear();
