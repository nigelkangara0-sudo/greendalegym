/* ===== IMAGE PLACEHOLDERS ===== */
// Any <img data-ph="WIDTHxHEIGHT"> whose file is missing shows a box
// that tells you which file to add.
document.querySelectorAll("img[data-ph]").forEach((img) => {
  const original = img.getAttribute("src");
  const [w, h] = (img.dataset.ph || "800x600").split("x").map(Number);

  function showPlaceholder() {
    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
      `<rect width="100%" height="100%" fill="#222"/>` +
      `<rect x="2" y="2" width="${w - 4}" height="${h - 4}" fill="none" stroke="#ffd700" stroke-width="2" stroke-dasharray="10 8"/>` +
      `<text x="50%" y="46%" fill="#ffd700" font-family="Arial, sans-serif" font-size="${Math.max(14, Math.round(w / 22))}" text-anchor="middle">Add your image here</text>` +
      `<text x="50%" y="56%" fill="#bbb" font-family="Arial, sans-serif" font-size="${Math.max(12, Math.round(w / 30))}" text-anchor="middle">${original}</text>` +
      `</svg>`;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  img.addEventListener("error", showPlaceholder, { once: true });
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
});
