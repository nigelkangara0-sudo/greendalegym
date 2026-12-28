/* ===== WEEKLY TIMETABLE ===== */
// EDIT THIS: replace with your real classes, times and coaches.
// tag must be one of: strength, fitness, fatloss, weightgain
const TAGS = {
  strength: "Strength",
  fitness: "Fitness",
  fatloss: "Fat Loss",
  weightgain: "Weight Gain",
};

const schedule = {
  Mon: [
    { time: "06:00 - 07:00", name: "Strength Foundations", coach: "Coach Farai", tag: "strength" },
    { time: "09:00 - 10:00", name: "Cardio Burn", coach: "Coach Chipo", tag: "fatloss" },
    { time: "17:30 - 18:30", name: "Functional Fitness", coach: "Coach Tafara", tag: "fitness" },
    { time: "19:00 - 20:00", name: "Mass Builder", coach: "Coach Farai", tag: "weightgain" },
  ],
  Tue: [
    { time: "06:00 - 07:00", name: "HIIT Express", coach: "Coach Chipo", tag: "fatloss" },
    { time: "12:30 - 13:30", name: "Lunch-Hour Strength", coach: "Coach Tafara", tag: "strength" },
    { time: "18:00 - 19:00", name: "Mobility and Core", coach: "Coach Rudo", tag: "fitness" },
  ],
  Wed: [
    { time: "06:00 - 07:00", name: "Power Lifting", coach: "Coach Farai", tag: "strength" },
    { time: "09:00 - 10:00", name: "Mass Builder", coach: "Coach Tafara", tag: "weightgain" },
    { time: "17:30 - 18:30", name: "Fat Burn Circuit", coach: "Coach Chipo", tag: "fatloss" },
    { time: "19:00 - 20:00", name: "Cardio and Conditioning", coach: "Coach Rudo", tag: "fitness" },
  ],
  Thu: [
    { time: "06:00 - 07:00", name: "HIIT Express", coach: "Coach Chipo", tag: "fatloss" },
    { time: "12:30 - 13:30", name: "Full Body Strength", coach: "Coach Farai", tag: "strength" },
    { time: "18:00 - 19:00", name: "Functional Fitness", coach: "Coach Tafara", tag: "fitness" },
  ],
  Fri: [
    { time: "06:00 - 07:00", name: "Strength Foundations", coach: "Coach Farai", tag: "strength" },
    { time: "09:00 - 10:00", name: "Mass Builder", coach: "Coach Tafara", tag: "weightgain" },
    { time: "17:30 - 18:30", name: "Burn and Sweat", coach: "Coach Chipo", tag: "fatloss" },
  ],
  Sat: [
    { time: "08:00 - 09:30", name: "Weekend Warrior Bootcamp", coach: "Coach Tafara", tag: "fatloss" },
    { time: "10:00 - 11:00", name: "Power Lifting", coach: "Coach Farai", tag: "strength" },
    { time: "11:30 - 12:30", name: "Stretch and Recover", coach: "Coach Rudo", tag: "fitness" },
  ],
  Sun: [
    { time: "09:00 - 10:00", name: "Family Fitness", coach: "Coach Rudo", tag: "fitness" },
    { time: "10:30 - 11:30", name: "Open Gym", coach: "All coaches", tag: "fitness" },
  ],
};

const dayNames = Object.keys(schedule); // Mon..Sun
const tabsEl = document.getElementById("ttTabs");
const bodyEl = document.getElementById("ttBody");

function renderDay(day) {
  tabsEl.querySelectorAll(".tt__tab").forEach((t) => {
    const on = t.dataset.day === day;
    t.classList.toggle("active", on);
    t.setAttribute("aria-selected", on);
  });

  const classes = schedule[day] || [];
  bodyEl.innerHTML = classes.length
    ? classes.map((c, i) => `
        <div class="tt__row" style="animation-delay:${i * 0.07}s">
          <span class="tt__time">${c.time}</span>
          <span class="tt__name">${c.name}<span class="tt__coach">${c.coach}</span></span>
          <span class="tt__tag tag--${c.tag}">${TAGS[c.tag]}</span>
        </div>`).join("")
    : `<p style="text-align:center;color:#bdbdbd">Rest day. See you tomorrow!</p>`;
}

if (tabsEl && bodyEl) {
  tabsEl.innerHTML = dayNames
    .map((d) => `<button class="tt__tab" role="tab" data-day="${d}">${d}</button>`)
    .join("");
  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".tt__tab");
    if (tab) renderDay(tab.dataset.day);
  });

  // Start on today (JS: 0 = Sunday)
  const today = dayNames[(new Date().getDay() + 6) % 7];
  renderDay(today);
}