// LittleParole — small script shared by all pages.
// 1) Builds product cards from data/products.json
// 2) Shows a soft placeholder when a photo hasn't been added to /images yet

const CATEGORY_LABELS = {
  routine: "Routine wall",
  learning: "Learning wall",
  gifts: "Gifts",
  languages: "Other languages",
};

// If an image file is missing, keep the box and show its label instead of a broken icon.
function placeholderOnError(img) {
  const markMissing = () => {
    const box = img.parentElement;
    img.remove();
    if (box) box.classList.add("missing");
  };
  // The image may already have failed before this script ran.
  if (img.complete && img.naturalWidth === 0) markMissing();
  else img.addEventListener("error", markMissing);
}
document.querySelectorAll(".ph img").forEach(placeholderOnError);

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function cardHtml(p) {
  return `
    <article class="card" data-category="${escapeHtml(p.category)}">
      <div class="ph" data-label="${escapeHtml(p.title)}"><img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)} poster" loading="lazy"></div>
      <div class="card-body">
        <span class="tag">${escapeHtml(CATEGORY_LABELS[p.category] || "")}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p class="it">${escapeHtml(p.italian || "")}</p>
        <p>${escapeHtml(p.description || "")}</p>
        <div class="meta">
          <span class="price">${escapeHtml(p.price || "")}</span>
          <a class="btn" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">Buy on Etsy</a>
        </div>
      </div>
    </article>`;
}

async function renderProducts() {
  const grid = document.querySelector("[data-products]");
  if (!grid) return;

  let products = [];
  try {
    const res = await fetch("data/products.json");
    products = await res.json();
  } catch (e) {
    grid.innerHTML = '<p>Products couldn\'t load. <a href="https://www.etsy.com/shop/LittleParole">See them all on Etsy</a>.</p>';
    return;
  }

  // Home page shows only featured items; the shop shows everything.
  if (grid.dataset.products === "featured") products = products.filter((p) => p.featured);

  grid.innerHTML = products.map(cardHtml).join("");
  grid.querySelectorAll(".ph img").forEach(placeholderOnError);

  // Filter buttons (shop page). Also respects links like shop.html#routine
  const buttons = document.querySelectorAll(".filters button");
  function applyFilter(cat) {
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === cat)));
    grid.querySelectorAll(".card").forEach((c) => {
      c.hidden = !(cat === "all" || c.dataset.category === cat);
    });
  }
  buttons.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));
  if (buttons.length) {
    const fromHash = location.hash.replace("#", "");
    applyFilter(CATEGORY_LABELS[fromHash] ? fromHash : "all");
  }
}

renderProducts();

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
