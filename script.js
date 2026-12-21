const MENU_DATA = {
  uzbek: {
    id: "uzbek",
    badge: "O‘zbekiston • Milliy taomlar kitobi",
    heading: "O‘zbek Taomlari",
    description: "An’anaviy o‘zbek oshxonasining eng mashhur taomlari",
    categories: ["Barchasi", "Asosiy taomlar", "Xamirli taomlar", "Shirinliklar"],
    dishes: [
      {
        id: "uz-osh",
        name: "Toshkent Bayrami Palovi",
        category: "Asosiy taomlar",
        price: 42000,
        time: "25 daq",
        weight: "350 g",
        description: "Mol go‘shti, sariq sabzi, no‘xat, zira va sarimsoq bilan damlangan haqiqiy o‘zbek palovi.",
        ingredients: "Lazer guruchi, mol go‘shti, sariq sabzi, piyoz, no‘xat, zira, o‘simlik yog‘i",
        image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "uz-manti",
        name: "Qo‘l Kesma Manti",
        category: "Xamirli taomlar",
        price: 36000,
        time: "20 daq",
        weight: "300 g (5 dona)",
        description: "Qovoq va maydalangan go‘sht solingan, bug‘da pishirilgan yumshoq xamirli manti.",
        ingredients: "Bug‘doy uni, mol go‘shti, qovoq, piyoz, qora murch, tuz, smetana",
        image: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "uz-lagmon",
        name: "Qovurma Lag‘mon",
        category: "Asosiy taomlar",
        price: 38000,
        time: "18 daq",
        weight: "380 g",
        description: "Qo‘lda cho‘zilgan lag‘mon xamiri, sabzavotlar va shirador go‘sht bilan qovurilgan taom.",
        ingredients: "Lag‘mon xamiri, mol go‘shti, bulg‘or qalampiri, pomidor, selderey, sarimsoq",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "uz-somsa",
        name: "Tandir Somsa",
        category: "Xamirli taomlar",
        price: 14000,
        time: "15 daq",
        weight: "160 g",
        description: "Qarsildoq qatlamali xamir va zirali go‘sht qiymasi bilan tandirda yopilgan somsa.",
        ingredients: "Qatlamali xamir, qo‘y va mol go‘shti, piyoz, zira, kunjut",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "uz-shashlik",
        name: "Qiyma va Go‘sht Shashlik",
        category: "Asosiy taomlar",
        price: 46000,
        time: "22 daq",
        weight: "280 g",
        description: "Ko‘mir cho‘g‘ida pishirilgan xushbo‘y shashlik, marinadlangan piyoz va ko‘katlar bilan.",
        ingredients: "Mol go‘shti, dumbasi, qizil piyoz, kashnich, ziravorlar",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "uz-chakchak",
        name: "Asalli Chak-Chak",
        category: "Shirinliklar",
        price: 24000,
        time: "10 daq",
        weight: "200 g",
        description: "Tabiiy asal va yong‘oqlar bilan boyitilgan an’anaviy shirin desert.",
        ingredients: "Un, tuxum, tabiiy asal, yong‘oq, mayiz",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"
      }
    ]
  },
  europe: {
    id: "europe",
    badge: "Yevropa • Klassik oshxona kitobi",
    heading: "Yevropa Taomlari",
    description: "Italiya, Fransiya va boshqa Yevropa davlatlarining mashhur taomlari",
    categories: ["Barchasi", "Asosiy taomlar", "Pasta va Pizza", "Shirinliklar"],
    dishes: [
      {
        id: "eu-steak",
        name: "Ribeye Steyk",
        category: "Asosiy taomlar",
        price: 85000,
        time: "20 daq",
        weight: "320 g",
        description: "Rozmarin, sariyog‘ va sarimsoq bilan grilda pishirilgan shirali mol go‘shti steyki.",
        ingredients: "Mramor mol go‘shti, sariyog‘, rozmarin, sarimsoq, qora murch, dengiz tuzi",
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "eu-carbonara",
        name: "Pasta Karbonara",
        category: "Pasta va Pizza",
        price: 49000,
        time: "16 daq",
        weight: "310 g",
        description: "Italyan spagettisi, parmesan pishlog‘i, tuxum sarig‘i va dudlangan go‘sht sousi bilan.",
        ingredients: "Spagetti, parmesan pishlog‘i, tuxum sarig‘i, dudlangan go‘sht, qora murch",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "eu-margherita",
        name: "Pizza Margherita",
        category: "Pasta va Pizza",
        price: 54000,
        time: "18 daq",
        weight: "420 g",
        description: "Yupqa xamir, pomidor sousi, mozzarella pishlog‘i va yangi rayhon barglari bilan klassik pizza.",
        ingredients: "Pizza xamiri, san-marzano pomidor sousi, mozzarella, rayhon, zaytun yog‘i",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "eu-salmon",
        name: "Losos Balig‘i Fileysi",
        category: "Asosiy taomlar",
        price: 78000,
        time: "19 daq",
        weight: "270 g",
        description: "Limon va ko‘katli sous bilan pishirilgan losos balig‘i, sabzavot garniri bilan.",
        ingredients: "Losos filesi, limon, zaytun yog‘i, brokkoli, cherry pomidor",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "eu-risotto",
        name: "Qo‘ziqorinli Risotto",
        category: "Pasta va Pizza",
        price: 47000,
        time: "22 daq",
        weight: "330 g",
        description: "Arborio guruchi, o‘rmon qo‘ziqorinlari va parmesan bilan tayyorlangan qaymoqli risotto.",
        ingredients: "Arborio guruchi, qo‘ziqorin, parmesan, piyoz, qaymoq, sariyog‘",
        image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80"
      },
      {
        id: "eu-tiramisu",
        name: "Klassik Tiramisu",
        category: "Shirinliklar",
        price: 34000,
        time: "10 daq",
        weight: "180 g",
        description: "Kofega botirilgan savoiardi pechenyesi, mascarpone kremi va kakao kukuni bilan italyan deserti.",
        ingredients: "Mascarpone pishlog‘i, savoiardi pechenyesi, espresso kofe, kakao, shakar",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80"
      }
    ]
  }
};

// Rasm yuklanmasa, har bir taom uchun chiroyli SVG placeholder yaratuvchi funksiya
function createFallbackImage(title, accentColor) {
  const safeTitle = String(title).replace(/[<>&"]/g, "");
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
      <rect width="800" height="500" fill="#f3ead8"/>
      <rect x="28" y="28" width="744" height="444" rx="22" fill="#fffdf8" stroke="${accentColor}" stroke-width="4"/>
      <circle cx="400" cy="195" r="78" fill="${accentColor}" opacity="0.14"/>
      <text x="400" y="212" text-anchor="middle" font-size="64" font-family="Segoe UI, sans-serif">🍽️</text>
      <text x="400" y="315" text-anchor="middle" font-size="34" font-weight="700" fill="#1f1a17" font-family="Segoe UI, sans-serif">${safeTitle}</text>
      <text x="400" y="360" text-anchor="middle" font-size="20" fill="#5e534a" font-family="Segoe UI, sans-serif">Taom fotosurati</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function formatPrice(sum) {
  return `${sum.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} so‘m`;
}

// Holat (state)
const state = {
  activeBook: null,
  activeCategory: "Barchasi",
  searchQuery: "",
  selectedDishId: null,
  cart: []
};

// DOM elementlar
const topBar = document.getElementById("topBar");
const backToBooksBtn = document.getElementById("backToBooksBtn");
const activeBookBadge = document.getElementById("activeBookBadge");
const openCartBtn = document.getElementById("openCartBtn");
const cartCountEl = document.getElementById("cartCount");

const booksStage = document.getElementById("booksStage");
const uzbekCountLabel = document.getElementById("uzbekCountLabel");
const europeCountLabel = document.getElementById("europeCountLabel");

const menuBookView = document.getElementById("menuBookView");
const menuHeading = document.getElementById("menuHeading");
const menuDescription = document.getElementById("menuDescription");
const searchInput = document.getElementById("searchInput");
const categoryPills = document.getElementById("categoryPills");
const dishesGrid = document.getElementById("dishesGrid");

// Dish modal
const dishModal = document.getElementById("dishModal");
const closeDishModal = document.getElementById("closeDishModal");
const modalDishImg = document.getElementById("modalDishImg");
const modalDishCategory = document.getElementById("modalDishCategory");
const modalDishTitle = document.getElementById("modalDishTitle");
const modalDishDesc = document.getElementById("modalDishDesc");
const modalDishTime = document.getElementById("modalDishTime");
const modalDishWeight = document.getElementById("modalDishWeight");
const modalDishIngredients = document.getElementById("modalDishIngredients");
const modalDishPrice = document.getElementById("modalDishPrice");
const modalAddToCartBtn = document.getElementById("modalAddToCartBtn");

// Cart modal
const cartModal = document.getElementById("cartModal");
const closeCartModal = document.getElementById("closeCartModal");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalPriceEl = document.getElementById("cartTotalPrice");
const clearCartBtn = document.getElementById("clearCartBtn");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutMessage = document.getElementById("checkoutMessage");

function initBookCounts() {
  uzbekCountLabel.textContent = `${MENU_DATA.uzbek.dishes.length} ta taom`;
  europeCountLabel.textContent = `${MENU_DATA.europe.dishes.length} ta taom`;
}

function getAllDishes() {
  return [...MENU_DATA.uzbek.dishes, ...MENU_DATA.europe.dishes];
}

function findDishById(dishId) {
  return getAllDishes().find((d) => d.id === dishId) || null;
}

function getCurrentAccentColor() {
  return state.activeBook === "europe" ? "#7c2329" : "#0f5c4c";
}

function openBook(bookKey) {
  const book = MENU_DATA[bookKey];
  if (!book) return;

  state.activeBook = bookKey;
  state.activeCategory = "Barchasi";
  state.searchQuery = "";
  searchInput.value = "";

  document.body.classList.toggle("theme-europe", bookKey === "europe");
  activeBookBadge.textContent = book.badge;
  menuHeading.textContent = book.heading;
  menuDescription.textContent = book.description;

  booksStage.hidden = true;
  topBar.hidden = false;
  menuBookView.hidden = false;

  renderCategories();
  renderDishes();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function returnToTable() {
  state.activeBook = null;
  document.body.classList.remove("theme-europe");
  menuBookView.hidden = true;
  topBar.hidden = true;
  booksStage.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderCategories() {
  const book = MENU_DATA[state.activeBook];
  categoryPills.innerHTML = "";

  book.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cat-btn${cat === state.activeCategory ? " active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      state.activeCategory = cat;
      renderCategories();
      renderDishes();
    });
    categoryPills.appendChild(btn);
  });
}

function renderDishes() {
  const book = MENU_DATA[state.activeBook];
  const query = state.searchQuery.trim().toLowerCase();
  const accent = getCurrentAccentColor();

  const filtered = book.dishes.filter((dish) => {
    const matchesCat =
      state.activeCategory === "Barchasi" || dish.category === state.activeCategory;
    const matchesQuery =
      !query ||
      dish.name.toLowerCase().includes(query) ||
      dish.description.toLowerCase().includes(query) ||
      dish.ingredients.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  dishesGrid.innerHTML = "";

  if (filtered.length === 0) {
    dishesGrid.innerHTML = `
      <div class="empty-state">
        <p>Ushbu filtr bo‘yicha taom topilmadi.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((dish) => {
    const card = document.createElement("article");
    card.className = "dish-card";

    const fallbackUrl = createFallbackImage(dish.name, accent);

    card.innerHTML = `
      <div class="dish-img-wrap" data-detail-id="${dish.id}">
        <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
      </div>
      <div class="dish-content">
        <div class="dish-top-meta">
          <span class="dish-category-badge">${dish.category}</span>
          <span class="dish-time">⏱ ${dish.time}</span>
        </div>
        <h3 class="dish-title" data-detail-id="${dish.id}">${dish.name}</h3>
        <p class="dish-desc">${dish.description}</p>
        <div class="dish-bottom">
          <span class="dish-price">${formatPrice(dish.price)}</span>
          <div class="dish-actions">
            <button type="button" class="btn-detail" data-detail-id="${dish.id}">Batafsil</button>
            <button type="button" class="btn-primary" data-add-id="${dish.id}">+ Qo‘shish</button>
          </div>
        </div>
      </div>
    `;

    const imgEl = card.querySelector("img");
    imgEl.addEventListener("error", () => {
      if (imgEl.src !== fallbackUrl) {
        imgEl.src = fallbackUrl;
      }
    });

    card.querySelectorAll("[data-detail-id]").forEach((el) => {
      el.addEventListener("click", () => openDishDetail(dish.id));
    });

    card.querySelector("[data-add-id]").addEventListener("click", () => {
      addToCart(dish.id);
    });

    dishesGrid.appendChild(card);
  });
}

function openDishDetail(dishId) {
  const dish = findDishById(dishId);
  if (!dish) return;

  state.selectedDishId = dish.id;
  const fallbackUrl = createFallbackImage(dish.name, getCurrentAccentColor());

  modalDishImg.onerror = () => {
    if (modalDishImg.src !== fallbackUrl) {
      modalDishImg.src = fallbackUrl;
    }
  };
  modalDishImg.src = dish.image;
  modalDishImg.alt = dish.name;

  modalDishCategory.textContent = dish.category;
  modalDishTitle.textContent = dish.name;
  modalDishDesc.textContent = dish.description;
  modalDishTime.textContent = `⏱ Tayyorlanish: ${dish.time}`;
  modalDishWeight.textContent = `⚖️ Porsiya: ${dish.weight}`;
  modalDishIngredients.textContent = dish.ingredients;
  modalDishPrice.textContent = formatPrice(dish.price);

  dishModal.hidden = false;
}

function closeDishModalFn() {
  dishModal.hidden = true;
  state.selectedDishId = null;
}

function addToCart(dishId) {
  const dish = findDishById(dishId);
  if (!dish) return;

  const existing = state.cart.find((item) => item.id === dishId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: dish.id, qty: 1 });
  }
  updateCartBadge();
}

function changeCartQty(dishId, delta) {
  const item = state.cart.find((i) => i.id === dishId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((i) => i.id !== dishId);
  }
  updateCartBadge();
  renderCart();
}

function updateCartBadge() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;
}

function openCartModalFn() {
  checkoutMessage.hidden = true;
  checkoutMessage.textContent = "";
  renderCart();
  cartModal.hidden = false;
}

function closeCartModalFn() {
  cartModal.hidden = true;
}

function renderCart() {
  cartItemsEl.innerHTML = "";

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = `<p class="dish-desc">Hozircha hech qanday taom tanlanmagan.</p>`;
    cartTotalPriceEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;

  state.cart.forEach((entry) => {
    const dish = findDishById(entry.id);
    if (!dish) return;

    const lineSum = dish.price * entry.qty;
    total += lineSum;

    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <strong>${dish.name}</strong>
        <div class="dish-time">${formatPrice(dish.price)} × ${entry.qty} = ${formatPrice(lineSum)}</div>
      </div>
      <div class="cart-qty-controls">
        <button type="button" class="qty-btn" data-delta="-1">−</button>
        <span>${entry.qty}</span>
        <button type="button" class="qty-btn" data-delta="1">+</button>
      </div>
    `;

    row.querySelector('[data-delta="-1"]').addEventListener("click", () => {
      changeCartQty(dish.id, -1);
    });
    row.querySelector('[data-delta="1"]').addEventListener("click", () => {
      changeCartQty(dish.id, 1);
    });

    cartItemsEl.appendChild(row);
  });

  cartTotalPriceEl.textContent = formatPrice(total);
}

// Hodisalar (Event listeners)
document.querySelectorAll(".book-card").forEach((card) => {
  card.addEventListener("click", () => {
    const bookKey = card.getAttribute("data-book");
    openBook(bookKey);
  });
});

backToBooksBtn.addEventListener("click", returnToTable);

searchInput.addEventListener("input", (e) => {
  state.searchQuery = e.target.value;
  renderDishes();
});

closeDishModal.addEventListener("click", closeDishModalFn);
dishModal.addEventListener("click", (e) => {
  if (e.target === dishModal) closeDishModalFn();
});

modalAddToCartBtn.addEventListener("click", () => {
  if (state.selectedDishId) {
    addToCart(state.selectedDishId);
    closeDishModalFn();
  }
});

openCartBtn.addEventListener("click", openCartModalFn);
closeCartModal.addEventListener("click", closeCartModalFn);
cartModal.addEventListener("click", (e) => {
  if (e.target === cartModal) closeCartModalFn();
});

clearCartBtn.addEventListener("click", () => {
  state.cart = [];
  checkoutMessage.hidden = true;
  updateCartBadge();
  renderCart();
});

checkoutBtn.addEventListener("click", () => {
  if (state.cart.length === 0) return;
  checkoutMessage.textContent = "Buyurtmangiz ro‘yxatga olindi! Rahmat.";
  checkoutMessage.hidden = false;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!dishModal.hidden) closeDishModalFn();
    if (!cartModal.hidden) closeCartModalFn();
  }
});

// Boshlang'ich ishga tushirish
initBookCounts();
updateCartBadge();