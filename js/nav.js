/* ===== MOBILE MENU + INJECTED UI (progress bar, WhatsApp, back-to-top) ===== */
const nav = document.querySelector("nav");
const navLinks = document.querySelector(".nav__links");

// Hamburger button
const toggle = document.createElement("button");
toggle.className = "nav__toggle";
toggle.setAttribute("aria-label", "Toggle menu");
toggle.setAttribute("aria-expanded", "false");
toggle.innerHTML = "<span></span><span></span><span></span>";
nav.appendChild(toggle);

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", isOpen);
});
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) nav.classList.remove("open");
});

// Progress bar, WhatsApp button, back-to-top button
const waText = encodeURIComponent("Hi Greendale GYM, I'd like to know more about joining.");
document.body.insertAdjacentHTML("beforeend", `
  <div class="progress" id="progress"></div>
  <a class="whatsapp" href="https://wa.me/${WA_NUMBER}?text=${waText}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
    <svg viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/>
      <circle cx="8" cy="12" r="1.3" fill="#25d366"/>
      <circle cx="12" cy="12" r="1.3" fill="#25d366"/>
      <circle cx="16" cy="12" r="1.3" fill="#25d366"/>
    </svg>
  </a>
  <button class="to-top" id="toTop" aria-label="Back to top">&uarr;</button>
`);

document.getElementById("toTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});