/* ===== GALLERY FILTER + LIGHTBOX ===== */
const gFilters = document.querySelectorAll(".g-filter");
const gItems = [...document.querySelectorAll(".g-item")];

// Filter buttons
gFilters.forEach((btn) => {
  btn.addEventListener("click", () => {
    gFilters.forEach((b) => b.classList.toggle("active", b === btn));
    const cat = btn.dataset.filter;
    gItems.forEach((item) => {
      item.hidden = !(cat === "all" || item.dataset.cat === cat);
    });
  });
});

// Lightbox (created here so the HTML stays short)
document.body.insertAdjacentHTML("beforeend", `
  <div class="lightbox" id="lightbox" aria-hidden="true">
    <button class="lightbox__close" aria-label="Close photo">&times;</button>
    <button class="lightbox__nav lightbox__prev" aria-label="Previous photo">&#8249;</button>
    <div>
      <img id="lbImg" alt="">
      <p id="lbCap"></p>
    </div>
    <button class="lightbox__nav lightbox__next" aria-label="Next photo">&#8250;</button>
  </div>
`);

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCap = document.getElementById("lbCap");
let lbIndex = 0;

const visibleItems = () => gItems.filter((item) => !item.hidden);

function showPhoto(i) {
  const list = visibleItems();
  if (!list.length) return;
  lbIndex = (i + list.length) % list.length;
  const img = list[lbIndex].querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
  lbCap.textContent = img.alt;
}
function openLightbox(i) {
  showPhoto(i);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

gItems.forEach((item) => {
  item.addEventListener("click", () => openLightbox(visibleItems().indexOf(item)));
});
lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lightbox__prev").addEventListener("click", () => showPhoto(lbIndex - 1));
lightbox.querySelector(".lightbox__next").addEventListener("click", () => showPhoto(lbIndex + 1));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
  if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
});