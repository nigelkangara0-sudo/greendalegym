/* ===== CONFIG ===== */
// Your WhatsApp number: country code + number, no "+", no spaces, no leading 0
const WA_NUMBER = "263790289971"; // <-- CHANGE THIS
const FORM_ENDPOINT = "https://formspree.io/f/mjywvadw";

/* ===== TYPE + REVEAL (what you already have) ===== */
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

function typeText(el, speed = 20) {
  el.querySelectorAll(".char").forEach((char, i) => {
    setTimeout(() => char.classList.add("on"), i * speed);
  });
} 

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    if (entry.target.classList.contains("type")) typeText(entry.target);
    if (entry.target.classList.contains("reveal")) entry.target.classList.add("visible");
    observer.unobserve(entry.target);
  });
}, { threshold: 0.3 });

document.querySelectorAll(".type, .reveal").forEach((el) => observer.observe(el));

/* ===== ANIMATED COUNTERS ===== */
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    const suffix = el.dataset.suffix || "";
    const duration = 2000;
    const start = performance.now();

    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // slows down near the end
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

document.querySelectorAll(".counter").forEach((el) => counterObserver.observe(el));

/* ===== INJECT EXTRA UI (works on every page) ===== */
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

// Progress bar, WhatsApp, back-to-top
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

const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ===== SCROLL EFFECTS (nav, progress, back-to-top, parallax) ===== */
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

/* ===== EXPLORE SLIDER ===== */
const grid = document.querySelector(".explore__grid");
if (grid) {
  const [prev, next] = document.querySelectorAll(".explore__nav span");
  const step = () => {
    const card = grid.querySelector(".explore__card");
    return card.offsetWidth + (parseFloat(getComputedStyle(grid).columnGap) || 0);
  };
  next.addEventListener("click", () => {
    const atEnd = grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 5;
    grid.scrollTo({ left: atEnd ? 0 : grid.scrollLeft + step(), behavior: "smooth" });
  });
  prev.addEventListener("click", () => {
    const atStart = grid.scrollLeft <= 5;
    grid.scrollTo({ left: atStart ? grid.scrollWidth : grid.scrollLeft - step(), behavior: "smooth" });
  });
}

/* ===== REVIEW SLIDER ===== */
const rText = document.querySelector(".review__content > p");
if (rText) {
  const rMember = document.querySelector(".review__member");
  const rImg = rMember.querySelector("img");
  const rName = rMember.querySelector("h4");
  const rRole = rMember.querySelector(".review__member__details p");

  // First review is read from your HTML. Edit/add the others below.
  const reviews = [
    {
      text: rText.textContent.trim(),
      name: rName.textContent,
      role: rRole.textContent,
      img: rImg.getAttribute("src"),
    },
    {
      text: "I joined three months ago and the difference is unreal. The classes are fun, the trainers push you, and the gym is always clean.",
      name: "Tendai Moyo",
      role: "Teacher",
      img: "assets/member.jpg",
    },
    {
      text: "The weight gain program changed my life. I finally have a plan that works, and the staff check on my progress every week.",
      name: "Rudo Chikwanha",
      role: "Student",
      img: "assets/member.jpg",
    },
  ];

  let index = 0;
  function showReview(i) {
    index = (i + reviews.length) % reviews.length;
    rText.classList.add("swap");
    rMember.classList.add("swap");
    setTimeout(() => {
      const r = reviews[index];
      rText.textContent = r.text;
      rName.textContent = r.name;
      rRole.textContent = r.role;
      rImg.src = r.img;
      rText.classList.remove("swap");
      rMember.classList.remove("swap");
    }, 300);
  }

  const [rPrev, rNext] = document.querySelectorAll(".review__nav span");
  rPrev.addEventListener("click", () => showReview(index - 1));
  rNext.addEventListener("click", () => showReview(index + 1));
}

/* ===== MODALS: JOIN FORM + BMI CALCULATOR ===== */
document.body.insertAdjacentHTML("beforeend", `
  <div class="modal" id="joinModal">
    <div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="joinTitle">
      <button class="modal__close" aria-label="Close">&times;</button>
      <h3 id="joinTitle">Join Greendale GYM</h3>
      <p class="modal__sub">Leave your details and we'll chat with you on WhatsApp.</p>
      <form id="joinForm" novalidate>
        <div class="field">
          <label for="jName">Full name</label>
          <input id="jName" name="fullname" type="text" autocomplete="name">
          <small class="err"></small>
        </div>
        <div class="field">
          <label for="jPhone">Phone number</label>
          <input id="jPhone" name="phone" type="tel" autocomplete="tel" placeholder="0771 234 567">
          <small class="err"></small>
        </div>
        <div class="field">
          <label for="jPlan">Plan</label>
          <select id="jPlan" name="plan">
            <option value="Not sure yet">Not sure yet</option>
            <option value="Basic Plan">Basic Plan - $16</option>
            <option value="Weekly Plan">Weekly Plan - $25</option>
            <option value="Monthly Plan">Monthly Plan - $45</option>
          </select>
        </div>
        <button class="modal__submit" type="submit">Send</button>
      </form>
      <div class="modal__done" id="joinDone" hidden></div>
    </div>
  </div>

  <div class="modal" id="bmiModal">
    <div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="bmiTitle">
      <button class="modal__close" aria-label="Close">&times;</button>
      <h3 id="bmiTitle">BMI Calculator</h3>
      <p class="modal__sub">Find out where you are and which program suits you.</p>
      <form id="bmiForm" novalidate>
        <div class="field">
          <label for="bWeight">Weight (kg)</label>
          <input id="bWeight" name="weight" type="number" inputmode="decimal" placeholder="e.g. 70">
          <small class="err"></small>
        </div>
        <div class="field">
          <label for="bHeight">Height (cm)</label>
          <input id="bHeight" name="height" type="number" inputmode="decimal" placeholder="e.g. 170">
          <small class="err"></small>
        </div>
        <button class="modal__submit" type="submit">Calculate</button>
      </form>
      <div class="bmi__result" id="bmiResult" hidden></div>
    </div>
  </div>
`);

const joinModal = document.getElementById("joinModal");
const bmiModal = document.getElementById("bmiModal");
const joinForm = document.getElementById("joinForm");
const joinDone = document.getElementById("joinDone");
const bmiForm = document.getElementById("bmiForm");
const bmiResult = document.getElementById("bmiResult");

function openModal(modal) {
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
  const first = modal.querySelector("input, select");
  if (first) setTimeout(() => first.focus(), 50);
}
function closeModal(modal) {
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
document.querySelectorAll(".modal").forEach((modal) => {
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modal__close")) closeModal(modal);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.querySelectorAll(".modal.open").forEach((m) => closeModal(m));
});

function setError(input, message) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", !!message);
  field.querySelector(".err").textContent = message || "";
  return !message;
}
function clearErrors(form) {
  form.querySelectorAll(".field").forEach((f) => {
    f.classList.remove("invalid");
    const err = f.querySelector(".err");
    if (err) err.textContent = "";
  });
}

// Every "Join" button opens the join popup
const joinTriggers = "nav .btn2, .header__content .btn2, .class__content .btn2, .price__btn, .explore__card a";
document.querySelectorAll(joinTriggers).forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    nav.classList.remove("open");
    joinForm.reset();
    clearErrors(joinForm);
    joinForm.hidden = false;
    joinDone.hidden = true;
    // Pricing buttons pre-select their plan
    const card = btn.closest(".price__card");
    if (card) joinForm.elements.plan.value = card.querySelector("h4").textContent.trim();
    openModal(joinModal);
  });
});

// Footer "BMI Calculator" link opens the BMI popup
[...document.querySelectorAll(".footer__col a")]
  .filter((a) => /bmi/i.test(a.textContent))
  .forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      bmiForm.reset();
      clearErrors(bmiForm);
      bmiResult.hidden = true;
      openModal(bmiModal);
    });
  });

// Join form validation + send to WhatsApp
joinForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const { fullname, phone, plan } = joinForm.elements;
  const cleanPhone = phone.value.replace(/[\s-]/g, "");

  const okName = setError(fullname, fullname.value.trim().length >= 2 ? "" : "Please enter your full name.");
  const okPhone = setError(
    phone,
    /^(?:\+263|263|0)7\d{8}$/.test(cleanPhone) ? "" : "Enter a valid number, e.g. 0771 234 567."
  );
  if (!okName || !okPhone) return;

  const message =
    `Hi Greendale GYM, my name is ${fullname.value.trim()}. ` +
    `I'm interested in: ${plan.value}. My number is ${phone.value.trim()}.`;

  joinForm.hidden = true;
  joinDone.hidden = false;
  joinDone.textContent = `Thanks, ${fullname.value.trim()}! Opening WhatsApp so you can send your details...`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

// BMI calculation
bmiForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const wEl = bmiForm.elements.weight;
  const hEl = bmiForm.elements.height;
  const w = parseFloat(wEl.value);
  const h = parseFloat(hEl.value);

  const okW = setError(wEl, w >= 20 && w <= 300 ? "" : "Enter your weight in kg (20 to 300).");
  const okH = setError(hEl, h >= 100 && h <= 250 ? "" : "Enter your height in cm (100 to 250).");
  if (!okW || !okH) return;

  const bmi = w / Math.pow(h / 100, 2);
  let category, tip;
  if (bmi < 18.5) {
    category = "Underweight";
    tip = "Our Weight Gain program can help you build up in a healthy way.";
  } else if (bmi < 25) {
    category = "Healthy weight";
    tip = "Great! Our Strength and Physical Fitness programs will help you stay there.";
  } else if (bmi < 30) {
    category = "Overweight";
    tip = "Our Fat Loss program is a good place to start.";
  } else {
    category = "Obese range";
    tip = "Our trainers can build a safe plan for you. It's also worth speaking to a doctor.";
  }

  bmiResult.hidden = false;
  bmiResult.innerHTML =
    `<strong>${bmi.toFixed(1)}</strong><br>${category}<br>${tip}` +
    `<p class="bmi__note">BMI is a rough guide and doesn't account for muscle mass.</p>`;
});