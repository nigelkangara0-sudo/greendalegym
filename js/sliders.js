/* ===== EXPLORE SLIDER ===== */
const exploreGrid = document.querySelector(".explore__grid");
if (exploreGrid) {
  const [prev, next] = document.querySelectorAll(".explore__nav span");
  const step = () => {
    const card = exploreGrid.querySelector(".explore__card");
    return card.offsetWidth + (parseFloat(getComputedStyle(exploreGrid).columnGap) || 0);
  };
  next.addEventListener("click", () => {
    const atEnd = exploreGrid.scrollLeft + exploreGrid.clientWidth >= exploreGrid.scrollWidth - 5;
    exploreGrid.scrollTo({ left: atEnd ? 0 : exploreGrid.scrollLeft + step(), behavior: "smooth" });
  });
  prev.addEventListener("click", () => {
    const atStart = exploreGrid.scrollLeft <= 5;
    exploreGrid.scrollTo({ left: atStart ? exploreGrid.scrollWidth : exploreGrid.scrollLeft - step(), behavior: "smooth" });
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

  let reviewIndex = 0;
  function showReview(i) {
    reviewIndex = (i + reviews.length) % reviews.length;
    rText.classList.add("swap");
    rMember.classList.add("swap");
    setTimeout(() => {
      const r = reviews[reviewIndex];
      rText.textContent = r.text;
      rName.textContent = r.name;
      rRole.textContent = r.role;
      rImg.src = r.img;
      rText.classList.remove("swap");
      rMember.classList.remove("swap");
    }, 300);
  }

  const [rPrev, rNext] = document.querySelectorAll(".review__nav span");
  rPrev.addEventListener("click", () => showReview(reviewIndex - 1));
  rNext.addEventListener("click", () => showReview(reviewIndex + 1));
}