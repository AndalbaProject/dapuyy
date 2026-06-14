/* ============================================================
   Snoopy Surprise • interaksi
   ============================================================ */
const $ = (id) => document.getElementById(id);

/* ---------- scattered colorful stars ---------- */
const starsWrap = $("stars");
const STAR_COLORS = ["#e7726a", "#7fb0e6", "#f3cf6b", "#8fd0a0", "#efa9c0", "#b6a3e6"];
function buildStars() {
  for (let i = 0; i < 34; i++) {
    const s = document.createElement("span");
    s.textContent = "★";
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.color = STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0];
    s.style.fontSize = 12 + Math.random() * 18 + "px";
    s.style.animationDelay = (Math.random() * 2.6).toFixed(2) + "s";
    starsWrap.appendChild(s);
  }
}
buildStars();

/* ---------- snoopy (SVG) ---------- */
function snoopySVG(variant) {
  const hat = (variant === "party")
    ? `<g><path d="M100 6 L80 48 L120 48 Z" fill="#f3cf6b" stroke="#222" stroke-width="3"/>
         <circle cx="100" cy="6" r="6" fill="#e7726a" stroke="#222" stroke-width="2"/>
         <path d="M84 40 h32" stroke="#7fb0e6" stroke-width="4"/></g>` : "";
  const cake = (variant === "cake")
    ? `<g transform="translate(118,150)">
         <rect x="-22" y="-6" width="44" height="22" rx="4" fill="#f7d8a8" stroke="#222" stroke-width="3"/>
         <rect x="-22" y="-6" width="44" height="8" fill="#f4b8ad"/>
         <rect x="-2" y="-22" width="4" height="14" fill="#7fb0e6"/>
         <circle cx="0" cy="-24" r="3" fill="#e7726a"/></g>` : "";
  return `<svg class="snoopy" viewBox="0 0 200 215" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    ${hat}
    <ellipse cx="100" cy="162" rx="56" ry="40" fill="#fff" stroke="#222" stroke-width="4"/>
    <ellipse cx="72" cy="196" rx="19" ry="11" fill="#fff" stroke="#222" stroke-width="4"/>
    <ellipse cx="128" cy="196" rx="19" ry="11" fill="#fff" stroke="#222" stroke-width="4"/>
    <circle cx="100" cy="92" r="46" fill="#fff" stroke="#222" stroke-width="4"/>
    <ellipse cx="58" cy="96" rx="14" ry="32" fill="#222"/>
    <ellipse cx="142" cy="96" rx="14" ry="32" fill="#222"/>
    <ellipse cx="100" cy="104" rx="10" ry="8" fill="#222"/>
    <circle cx="86" cy="84" r="3.6" fill="#222"/>
    <circle cx="112" cy="84" r="3.6" fill="#222"/>
    <path d="M100 112 Q100 122 90 124" fill="none" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <path d="M100 112 Q100 122 110 124" fill="none" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    ${cake}
  </svg>`;
}
document.querySelectorAll(".snoopy-slot[data-snoopy]").forEach((slot) => {
  slot.insertAdjacentHTML("afterbegin", snoopySVG(slot.dataset.snoopy));
});

/* ---------- typing text (satu per satu) ---------- */
function typeInto(el) {
  if (el.dataset.typed === "1") return;
  el.dataset.typed = "1";
  const text = el.dataset.text || "";
  el.textContent = "";
  el.classList.remove("done");
  let i = 0;
  (function step() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(step, 38);
    } else {
      el.classList.add("done");
    }
  })();
}

/* ---------- screen navigation ---------- */
const screens = document.querySelectorAll(".screen");
function showScreen(id) {
  screens.forEach((s) => {
    const on = s.dataset.screen === id;
    s.classList.toggle("active", on);
    if (on) {
      const t = s.querySelector(".type");
      if (t) { t.dataset.typed = "0"; setTimeout(() => typeInto(t), 350); }
    }
  });
  startMusicOnce();
}
/* type the first screen on load */
window.addEventListener("DOMContentLoaded", () => {
  const first = document.querySelector(".screen.active .type");
  if (first) setTimeout(() => typeInto(first), 500);
});

document.querySelectorAll("[data-go]").forEach((b) =>
  b.addEventListener("click", () => showScreen(b.dataset.go))
);
$("cakeBtn").addEventListener("click", () => { burstStars(); showScreen("toy"); });

/* no thanks -> kabur lalu balik */
const noBtn = $("noBtn");
let dodges = 0;
noBtn.addEventListener("mouseenter", () => {
  dodges++;
  noBtn.style.transform = `translate(${(Math.random()-0.5)*160}px, ${(Math.random()-0.5)*90}px)`;
  if (dodges > 3) noBtn.textContent = "yaudah deh, iya :)";
});
noBtn.addEventListener("click", () => { noBtn.style.transform = ""; showScreen("cake"); });

/* ---------- star burst saat buka cake ---------- */
function burstStars() {
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("span");
    s.textContent = "★";
    s.style.position = "fixed";
    s.style.left = "50%"; s.style.top = "50%";
    s.style.color = STAR_COLORS[(Math.random() * STAR_COLORS.length) | 0];
    s.style.fontSize = 14 + Math.random() * 18 + "px";
    s.style.zIndex = 30; s.style.pointerEvents = "none";
    document.body.appendChild(s);
    const ang = Math.random() * Math.PI * 2, dist = 80 + Math.random() * 160;
    const dx = Math.cos(ang) * dist, dy = Math.sin(ang) * dist;
    s.animate(
      [{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
       { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1.1)`, opacity: 0 }],
      { duration: 900 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.3,1)" }
    );
    setTimeout(() => s.remove(), 1400);
  }
}

/* ---------- musik ---------- */
const bgm = $("bgm");
const musicToggle = $("musicToggle");
let musicStarted = false;
function startMusicOnce() {
  if (musicStarted) return;
  musicStarted = true;
  bgm.volume = 0.5;
  bgm.play().then(() => musicToggle.classList.add("playing")).catch(() => { musicStarted = false; });
}
window.addEventListener("load", () => {
  bgm.volume = 0.5;
  bgm.play().then(() => { musicStarted = true; musicToggle.classList.add("playing"); }).catch(() => {});
});
["pointerdown", "touchstart", "keydown"].forEach((ev) =>
  document.addEventListener(ev, startMusicOnce, { passive: true })
);
musicToggle.addEventListener("click", (e) => {
  e.stopPropagation();
  if (bgm.paused) bgm.play().then(() => musicToggle.classList.add("playing")).catch(() => {});
  else { bgm.pause(); musicToggle.classList.remove("playing"); }
});
