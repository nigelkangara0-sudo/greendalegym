/* ===== TYPING + FADE-IN REVEAL ===== */
document.querySelectorAll(".type").forEach((el) => {
  const text = el.textContent.trim().replace(/\s+/g, " ");
  el.setAttribute("aria-label", text);
  el.textContent = "";
  text.split("").forEach((letter) => {
    const span = document.createElement("span");
    span.className = "char";
    span.setAttribute("aria-hidden", "true");
    span.textContent = letter;
    el.appendChild(span);
  });
});

function typeText(el, speed = 25) {
  el.querySelectorAll(".char").forEach((char, i) => {
    setTimeout(() => char.classList.add("on"), i * speed);
  });
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    if (entry.target.classList.contains("type")) typeText(entry.target);
    if (entry.target.classList.contains("reveal")) entry.target.classList.add("visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

document.querySelectorAll(".type, .reveal").forEach((el) => revealObserver.observe(el));