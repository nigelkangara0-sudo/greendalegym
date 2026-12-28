/* ===== SCROLL EFFECTS: sticky nav, progress bar, back-to-top, parallax ===== */
// Needs: nav (from nav.js)
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");
const heroImg = document.querySelector(".header__image img");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  nav.classList.toggle("scrolled", y > 50);
  toTop.classList.toggle("show", y > 500);
  if (heroImg && !reduceMotion && window.innerWidth > 900) {
    heroImg.style.transform = `translateY(${Math.min(y * 0.1, 60)}px)`;
  }
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(onScroll);
    ticking = true;
  }
}, { passive: true });
onScroll();