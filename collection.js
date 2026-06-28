const products = [
  { name: "Ribbed Tank Dress", price: 168, commission: 15, sold: 2100, category: "Clothing", tone: "blush", reason: "High save rate" },
  { name: "Mini Shoulder Bag", price: 245, commission: 12, sold: 980, category: "Bags", tone: "mint", reason: "Accessory attach" },
  { name: "Linen Pull-On Pant", price: 198, commission: 18, sold: 1600, category: "Clothing", tone: "sky", reason: "Travel friendly" },
  { name: "Slide Sandal", price: 135, commission: 14, sold: 1850, category: "Shoes", tone: "lemon", reason: "Warm-weather seller" },
  { name: "Tailored Vest", price: 228, commission: 16, sold: 940, category: "Clothing", tone: "charcoal", reason: "Office content fit" },
  { name: "Straight Trouser", price: 195, commission: 13, sold: 1320, category: "Clothing", tone: "ivory", reason: "Capsule staple" },
  { name: "Low Slingback", price: 298, commission: 11, sold: 720, category: "Shoes", tone: "denim", reason: "Polished upsell" },
  { name: "Leather Belt", price: 98, commission: 20, sold: 2600, category: "Accessories", tone: "olive", reason: "Low-friction add-on" },
  { name: "Polo Knit", price: 148, commission: 14, sold: 1450, category: "Clothing", tone: "sage", reason: "Soft prep" },
  { name: "Pleated Mini", price: 118, commission: 17, sold: 1900, category: "Clothing", tone: "ivory", reason: "Outfit builder" },
  { name: "Court Sneaker", price: 160, commission: 10, sold: 3100, category: "Shoes", tone: "clay", reason: "Best seller" },
  { name: "Canvas Tote", price: 96, commission: 18, sold: 3600, category: "Bags", tone: "canvas", reason: "Weekend add-on" },
  { name: "Crochet Shirt", price: 178, commission: 15, sold: 1250, category: "Clothing", tone: "sand", reason: "Try-on ready" },
  { name: "Relaxed Denim", price: 220, commission: 12, sold: 2900, category: "Clothing", tone: "denim", reason: "Creator demand" },
  { name: "Woven Flat", price: 145, commission: 18, sold: 1710, category: "Shoes", tone: "wicker", reason: "Brunch styling" },
  { name: "Gold Hoop Set", price: 74, commission: 22, sold: 5100, category: "Accessories", tone: "gold", reason: "Story link fit" },
  { name: "Satin Bias Skirt", price: 188, commission: 19, sold: 2400, category: "Clothing", tone: "blush", reason: "Clean-girl outfits" },
  { name: "Mesh Ballet Flat", price: 155, commission: 16, sold: 1800, category: "Shoes", tone: "ivory", reason: "Weekend styling" },
  { name: "Minimal Sunglasses", price: 110, commission: 17, sold: 2000, category: "Accessories", tone: "blue-tone", reason: "Easy add-on" },
  { name: "Lightweight Trench", price: 285, commission: 11, sold: 540, category: "Clothing", tone: "green-tone", reason: "Hero layer" }
];

const collections = {
  pastel: {
    label: "High-converting edit",
    title: "Pastel Summer Reset",
    intro: "Soft color, easy silhouettes, strong save-to-cart potential.",
    names: ["Ribbed Tank Dress", "Mini Shoulder Bag", "Linen Pull-On Pant", "Slide Sandal", "Satin Bias Skirt", "Mesh Ballet Flat"]
  },
  city: {
    label: "Audience match 92%",
    title: "City Basics, Sharper",
    intro: "Minimal staples with higher AOV and repeatable outfit hooks.",
    names: ["Tailored Vest", "Straight Trouser", "Low Slingback", "Leather Belt", "Oversized Poplin Shirt", "Lightweight Trench"]
  },
  courtside: {
    label: "Outfit collection",
    title: "Courtside Cool",
    intro: "Sporty prep built for carousel posts and affiliate outfit breakdowns.",
    names: ["Polo Knit", "Pleated Mini", "Court Sneaker", "Canvas Tote", "Striped Rugby Polo", "Minimal Sunglasses"]
  },
  brunch: {
    label: "Outfit collection",
    title: "Weekend Brunch Edit",
    intro: "Easy styling hooks for short-form video, mirror posts, and story links.",
    names: ["Crochet Shirt", "Relaxed Denim", "Woven Flat", "Gold Hoop Set", "Woven Bucket Bag", "Open-Knit Cardigan"]
  },
  audience: {
    label: "Daily picks",
    title: "Made for Your Audience",
    intro: "Daily picks with strong sell-through potential.",
    names: []
  }
};

const extraProducts = [
  { name: "Oversized Poplin Shirt", price: 142, commission: 14, sold: 3100, category: "Clothing", tone: "sky", reason: "Office to travel" },
  { name: "Striped Rugby Polo", price: 132, commission: 14, sold: 1600, category: "Clothing", tone: "prep-tone", reason: "Soft prep" },
  { name: "Woven Bucket Bag", price: 210, commission: 13, sold: 740, category: "Bags", tone: "wicker", reason: "Resort overlap" },
  { name: "Open-Knit Cardigan", price: 168, commission: 16, sold: 1200, category: "Clothing", tone: "sand", reason: "Layering hook" },
  { name: "Utility Mini Skirt", price: 128, commission: 17, sold: 1100, category: "Clothing", tone: "olive", reason: "City casual" },
  { name: "One-Shoulder Top", price: 118, commission: 20, sold: 2200, category: "Clothing", tone: "night-tone", reason: "Night-out seller" },
  { name: "Fine Rib Tank", price: 68, commission: 23, sold: 6400, category: "Clothing", tone: "rust-tone", reason: "Reliable staple" }
];

const state = {
  category: "All",
  sort: "recommended",
  price: "all",
  commission: "all",
  hotOnly: false
};

const params = new URLSearchParams(window.location.search);
const collectionKey = params.get("collection") || "audience";
const collection = collections[collectionKey] || collections.audience;
const baseProducts = collection.names.length
  ? [...products, ...extraProducts].filter((item) => collection.names.includes(item.name))
  : [...products, ...extraProducts];

document.getElementById("collectionLabel").textContent = collection.label;
document.getElementById("collectionTitle").textContent = collection.title;
document.getElementById("collectionIntro").textContent = collection.intro;

const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const sortSelect = document.getElementById("sortSelect");
const priceFilter = document.getElementById("priceFilter");
const commissionFilter = document.getElementById("commissionFilter");
const hotOnly = document.getElementById("hotOnly");
const resetFilters = document.getElementById("resetFilters");
const filterToggle = document.getElementById("filterToggle");
const filterPanel = document.getElementById("filterPanel");
const mobilePriceFilter = document.getElementById("mobilePriceFilter");
const mobileCommissionFilter = document.getElementById("mobileCommissionFilter");
const mobileHotOnly = document.getElementById("mobileHotOnly");
const mobileResetFilters = document.getElementById("mobileResetFilters");
const categoryButtons = [...document.querySelectorAll("[data-category]")];

function render() {
  let items = baseProducts.filter((item) => {
    const categoryMatch = state.category === "All" || item.category === state.category;
    const priceMatch =
      state.price === "all" ||
      (state.price === "under100" && item.price < 100) ||
      (state.price === "100to200" && item.price >= 100 && item.price <= 200) ||
      (state.price === "over200" && item.price > 200);
    const commissionMatch = state.commission === "all" || item.commission >= Number(state.commission);
    const hotMatch = !state.hotOnly || item.sold >= 1800;
    return categoryMatch && priceMatch && commissionMatch && hotMatch;
  });

  items = items.sort((a, b) => {
    if (state.sort === "sales") return b.sold - a.sold;
    if (state.sort === "commission") return b.commission - a.commission;
    if (state.sort === "priceLow") return a.price - b.price;
    if (state.sort === "priceHigh") return b.price - a.price;
    return b.sold + b.commission * 120 - (a.sold + a.commission * 120);
  });

  resultCount.textContent = `${items.length} products`;
  grid.innerHTML = items.map((item) => `
    <article class="detail-product-card">
      <div class="thumb ${item.tone}"></div>
      <div class="detail-product-copy">
        <p class="eyebrow">${item.category}</p>
        <h3>${item.name}</h3>
        <p>$${item.price} · ${item.commission}% commission</p>
        <em>${formatSold(item.sold)} sold</em>
        <span>${item.reason}</span>
      </div>
    </article>
  `).join("");
}

function formatSold(value) {
  return value >= 1000 ? `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k` : String(value);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.category = button.dataset.category;
    categoryButtons.forEach((item) => item.classList.toggle("active", item.dataset.category === state.category));
    render();
  });
});

sortSelect.addEventListener("change", () => {
  state.sort = sortSelect.value;
  render();
});

priceFilter.addEventListener("change", () => {
  state.price = priceFilter.value;
  mobilePriceFilter.value = state.price;
  render();
});

commissionFilter.addEventListener("change", () => {
  state.commission = commissionFilter.value;
  mobileCommissionFilter.value = state.commission;
  render();
});

hotOnly.addEventListener("change", () => {
  state.hotOnly = hotOnly.checked;
  mobileHotOnly.checked = state.hotOnly;
  render();
});

function resetAllFilters() {
  state.category = "All";
  state.sort = "recommended";
  state.price = "all";
  state.commission = "all";
  state.hotOnly = false;
  sortSelect.value = state.sort;
  priceFilter.value = state.price;
  commissionFilter.value = state.commission;
  hotOnly.checked = false;
  mobilePriceFilter.value = state.price;
  mobileCommissionFilter.value = state.commission;
  mobileHotOnly.checked = false;
  categoryButtons.forEach((item) => item.classList.toggle("active", item.dataset.category === "All"));
  render();
}

resetFilters.addEventListener("click", resetAllFilters);
mobileResetFilters.addEventListener("click", resetAllFilters);

mobilePriceFilter.addEventListener("change", () => {
  state.price = mobilePriceFilter.value;
  priceFilter.value = state.price;
  render();
});

mobileCommissionFilter.addEventListener("change", () => {
  state.commission = mobileCommissionFilter.value;
  commissionFilter.value = state.commission;
  render();
});

mobileHotOnly.addEventListener("change", () => {
  state.hotOnly = mobileHotOnly.checked;
  hotOnly.checked = state.hotOnly;
  render();
});

filterToggle.addEventListener("click", () => {
  filterPanel.hidden = !filterPanel.hidden;
  filterToggle.classList.toggle("active", !filterPanel.hidden);
});

render();
