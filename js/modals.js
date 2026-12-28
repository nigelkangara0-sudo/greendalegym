/* ===== MODALS: JOIN FORM + BMI CALCULATOR ===== */
// Needs: nav (from nav.js) and WA_NUMBER (from config.js)
document.body.insertAdjacentHTML("beforeend", `
  <div class="modal" id="joinModal">
    <div class="modal__box" role="dialog" aria-modal="true" aria-labelledby="joinTitle">
      <button class="modal__close" aria-label="Close">&times;</button>
      <h3 id="joinTitle">Join Greendale GYM</h3>
      <p class="modal__sub">Leave your details and we'll get back to you soon.</p>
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
          <label for="jEmail">Email</label>
          <input id="jEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com">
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
const joinTriggers = "nav .btn2, .header__content .btn2, .class__content .btn2, button.price__btn, .explore__card a, [data-join]";
document.querySelectorAll(joinTriggers).forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    nav.classList.remove("open");
    joinForm.reset();
    clearErrors(joinForm);
    joinForm.hidden = false;
    joinDone.hidden = true;
    const card = btn.closest(".price__card");
    if (card) joinForm.elements.plan.value = card.querySelector("h4").textContent.trim();
    openModal(joinModal);
  });
});

// Footer "BMI Calculator" link opens the BMI popup
[...document.querySelectorAll(".footer__col a, [data-bmi]")]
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
// Join form validation + send to your email (Formspree)
joinForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const { fullname, phone, email, plan } = joinForm.elements;
  const cleanPhone = phone.value.replace(/[\s-]/g, "");

  const okName = setError(fullname, fullname.value.trim().length >= 2 ? "" : "Please enter your full name.");
  const okPhone = setError(
    phone,
    /^(?:\+263|263|0)7\d{8}$/.test(cleanPhone) ? "" : "Enter a valid number, e.g. 0771 234 567."
  );
  const okEmail = setError(
    email,
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? "" : "Enter a valid email address."
  );
  if (!okName || !okPhone || !okEmail) return;

  const submitBtn = joinForm.querySelector(".modal__submit");
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending...";

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        name: fullname.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        plan: plan.value,
        _subject: "New Greendale GYM sign-up",
      }),
    });
    if (!res.ok) throw new Error("Request failed");

    // Success message + optional WhatsApp button
    joinForm.hidden = true;
    joinDone.hidden = false;
    joinDone.textContent = `Thanks, ${fullname.value.trim()}! We've received your details and will contact you soon.`;

    const message = `Hi Greendale GYM, my name is ${fullname.value.trim()}. I just signed up for: ${plan.value}.`;
    const wa = document.createElement("a");
    wa.className = "btn price__btn";
    wa.style.cssText = "display:inline-block;margin-top:1rem;";
    wa.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.textContent = "Chat with us on WhatsApp";
    joinDone.appendChild(document.createElement("br"));
    joinDone.appendChild(wa);
  } catch (err) {
    setError(email, "Something went wrong. Please try again or message us on WhatsApp.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send";
  }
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
