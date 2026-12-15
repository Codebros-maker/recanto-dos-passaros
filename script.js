/* ==========================================================================
   Recanto dos Pássaros Pet Shop — Catálogo de demonstração
   JavaScript puro · sem frameworks
   ========================================================================== */
"use strict";

/* ---------- Constantes ---------- */
const WHATSAPP_NUMBER = "5566996591318";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const STORAGE_KEY = "rdp_carrinho_v1";

const money = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const CATEGORIES = {
  aves: "Aves",
  aquarismo: "Aquarismo",
  racoes: "Rações",
  acessorios: "Acessórios",
  medicamentos: "Medicamentos",
};

/* ---------- Produtos de exemplo ----------
   Todos os preços são exemplos para demonstração. */
const PRODUCTS = [
  {
    id: "aves-calopsita-mansa",
    nome: "Calopsita mansa",
    categoria: "aves",
    descricao: "Ave de porte pequeno, ideal para iniciantes e ótimo cantador.",
    preco: 120,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "aves-periquito-australiano",
    nome: "Periquito australiano",
    categoria: "aves",
    descricao: "Pássaro sociável e colorido, perfeito para companhia.",
    preco: 95,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "aves-agapornis",
    nome: "Agapornis",
    categoria: "aves",
    descricao: "Pequeno, afetuoso e conhecido como inseparável.",
    preco: 180,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=75&sat=-20",
  },
  {
    id: "aves-canario-belga",
    nome: "Canário belga",
    categoria: "aves",
    descricao: "Canário de canto forte e penas vistosas.",
    preco: 110,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75&hue=60",
  },
  {
    id: "aqua-betta-mach",
    nome: "Betta macho",
    categoria: "aquarismo",
    descricao: "Peixe de aquário de águas quentes com nadadeiras vistosas.",
    preco: 35,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "aqua-kit-completo",
    nome: "Kit aquário completo",
    categoria: "aquarismo",
    descricao: "Aquário com iluminação, filtro e decoração para começar.",
    preco: 450,
    unidade: "kit",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1524704653288-7b1b3d2d3c4e?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "aqua-filtro-interno",
    nome: "Filtro interno para aquário",
    categoria: "aquarismo",
    descricao: "Filtro de cartucho para manter a água limpa e saudável.",
    preco: 85,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1524704653288-7b1b3d2d3c4e?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "aqua-racao-peixes",
    nome: "Ração para peixes tropicais",
    categoria: "aquarismo",
    descricao: "Ração flutuante completa para peixes de aquário.",
    preco: 25,
    unidade: "500 g",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "racoes-mistura-calopsitas",
    nome: "Mistura premium para calopsitas",
    categoria: "racoes",
    descricao: "Mistura balanceada com sementes e vitaminas para calopsitas.",
    preco: 40,
    unidade: "1 kg",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "racoes-extrusada-psitacideos",
    nome: "Ração extrusada para psitacídeos",
    categoria: "racoes",
    descricao: "Ração extrusada enriquecida para papagaios e periquitos.",
    preco: 55,
    unidade: "1 kg",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "racoes-mistura-canarios",
    nome: "Mistura especial para canários",
    categoria: "racoes",
    descricao: "Mistura fina ideal para canários de canto.",
    preco: 30,
    unidade: "500 g",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "racoes-farinha-ovo",
    nome: "Farinha de ovo para aves",
    categoria: "racoes",
    descricao: "Suplemento proteico para aves em postura ou crescimento.",
    preco: 22,
    unidade: "500 g",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "acess-gaiola-espacosa",
    nome: "Gaiola espaçosa para aves",
    categoria: "acessorios",
    descricao: "Gaiola ampla com bandeja removível e portas frontais.",
    preco: 320,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "acess-bebedouro-automatico",
    nome: "Bebedouro automático",
    categoria: "acessorios",
    descricao: "Bebedouro com reposição automática de água limpa.",
    preco: 45,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "acess-balanço-brinquedo",
    nome: "Balanço e brinquedo para aves",
    categoria: "acessorios",
    descricao: "Brinquedo de balanço colorido para entreter a ave.",
    preco: 28,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "acess-poleiro-natural",
    nome: "Poleiro natural",
    categoria: "acessorios",
    descricao: "Poleiro de madeira natural, confortável para as patas.",
    preco: 35,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "med-vermifugo-aves",
    nome: "Vermífugo para aves",
    categoria: "medicamentos",
    descricao: "Vermífugo oral indicado para aves de estimação.",
    preco: 38,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "med-complexo-vitam",
    nome: "Complexo vitamínico para aves",
    categoria: "medicamentos",
    descricao: "Suplemento vitamínico para fortalecer a imunidade.",
    preco: 42,
    unidade: "100 ml",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "med-probiotico-aves",
    nome: "Probiótico para aves",
    categoria: "medicamentos",
    descricao: "Probiótico para saúde intestinal e absorção de nutrientes.",
    preco: 48,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=75",
  },
  {
    id: "med-antiparasitario",
    nome: "Antiparasitário para aves",
    categoria: "medicamentos",
    descricao: "Antiparasitário para controle de ectoparasitas.",
    preco: 40,
    unidade: "unidade",
    selo: "Exemplo",
    imagem: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=800&q=75",
  },
];

/* ---------- Estado ---------- */
const state = {
  query: "",
  category: "todos",
  cart: new Map(), // id -> { produto, qty }
};

/* ---------- Helpers ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function normalize(str) {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function fmtBRL(value) {
  return money.format(value);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add("is-visible"));
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("is-visible");
    setTimeout(() => { toast.hidden = true; }, 300);
  }, 2600);
}

/* ---------- Persistência do carrinho ---------- */
function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    for (const [id, qty] of Object.entries(parsed)) {
      const p = PRODUCTS.find((x) => x.id === id);
      if (p && qty > 0) state.cart.set(id, { produto: p, qty: Math.floor(qty) });
    }
  } catch {
    /* localStorage indisponível ou dados inválidos — ignora */
  }
}

function saveCart() {
  try {
    const obj = {};
    state.cart.forEach(({ qty }, id) => { obj[id] = qty; });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch { /* ignora */ }
}

/* ---------- Renderização do catálogo ---------- */
const ICONS = {
  bird: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12c0 4.4-3.6 8-8 8s-8-3.6-8-8 3.6-8 8-8c1.5 0 2.9.4 4.1 1.1"/><path d="M20 12l-4-4m4 4l-4 4"/></svg>',
  fish: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12c3-4 6-4 9 0s6 4 9 0"/><path d="M3 17c3-4 6-4 9 0s6 4 9 0"/><circle cx="17" cy="7" r="2.5"/></svg>',
  food: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 9h14l-1.5 10a2 2 0 0 1-2 1.8h-7A2 2 0 0 1 6.5 19L5 9z"/><path d="M8 9V7a4 4 0 0 1 8 0v2"/></svg>',
  box: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h16l-1.5 11a2 2 0 0 1-2 1.8h-9A2 2 0 0 1 5.5 19L4 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  med: '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="7" width="16" height="14" rx="3"/><path d="M12 11v6M9 14h6"/></svg>',
};

const FALLBACK_ICON = {
  aves: ICONS.bird,
  aquarismo: ICONS.fish,
  racoes: ICONS.food,
  acessorios: ICONS.box,
  medicamentos: ICONS.med,
};

function productCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";
  card.dataset.id = product.id;

  const media = document.createElement("div");
  media.className = "product-card__media";

  if (product.imagem) {
    const img = document.createElement("img");
    img.src = product.imagem;
    img.alt = `Foto de exemplo: ${product.nome}`;
    img.loading = "lazy";
    img.width = 800;
    img.height = 600;
    img.addEventListener("error", () => {
      img.remove();
      media.appendChild(makeFallback(product));
    }, { once: true });
    media.appendChild(img);
  } else {
    media.appendChild(makeFallback(product));
  }

  if (product.selo) {
    const badge = document.createElement("span");
    badge.className = "product-card__badge";
    badge.textContent = product.selo;
    media.appendChild(badge);
  }

  const body = document.createElement("div");
  body.className = "product-card__body";

  const cat = document.createElement("span");
  cat.className = "product-card__cat";
  cat.textContent = CATEGORIES[product.categoria];

  const name = document.createElement("h3");
  name.className = "product-card__name";
  name.textContent = product.nome;

  const desc = document.createElement("p");
  desc.className = "product-card__desc";
  desc.textContent = product.descricao;

  const price = document.createElement("p");
  price.className = "product-card__price";
  price.textContent = fmtBRL(product.preco);
  price.append(` `);
  const unit = document.createElement("span");
  unit.className = "product-card__unit";
  unit.textContent = `/ ${product.unidade}`;
  price.appendChild(unit);

  const example = document.createElement("p");
  example.className = "product-card__example";
  example.textContent = "preço de exemplo";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "product-card__add";
  addBtn.setAttribute("aria-label", `Adicionar ${product.nome} ao pedido`);
  addBtn.innerHTML = `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
    Adicionar`;
  addBtn.addEventListener("click", () => addToCart(product.id, addBtn));

  body.append(cat, name, desc, price, example, addBtn);
  card.append(media, body);
  return card;
}

function makeFallback(product) {
  const fb = document.createElement("div");
  fb.className = "product-card__fallback";
  fb.setAttribute("role", "img");
  fb.setAttribute("aria-label", `${CATEGORIES[product.categoria]}: ${product.nome}`);
  fb.innerHTML = FALLBACK_ICON[product.categoria] || ICONS.box;
  const span = document.createElement("span");
  span.textContent = CATEGORIES[product.categoria];
  fb.appendChild(span);
  return fb;
}

/* ---------- Filtro e busca ---------- */
const grid = $("#products-grid");
const emptyState = $("#catalog-empty");
const countEl = $("#catalog-count");
const searchInput = $("#search-input");
const chips = $$(".chip[data-filter]");

function filteredProducts() {
  const q = normalize(state.query.trim());
  return PRODUCTS.filter((p) => {
    const inCat = state.category === "todos" || p.categoria === state.category;
    if (!inCat) return false;
    if (!q) return true;
    const hay = normalize(`${p.nome} ${CATEGORIES[p.categoria]} ${p.descricao}`);
    return q.split(/\s+/).every((term) => hay.includes(term));
  });
}

function renderCatalog() {
  const list = filteredProducts();
  grid.innerHTML = "";

  if (!list.length) {
    emptyState.hidden = false;
    countEl.textContent = "0 produtos encontrados";
    return;
  }
  emptyState.hidden = true;
  countEl.textContent = `${list.length} produto${list.length > 1 ? "s" : ""} encontrado${list.length > 1 ? "s" : ""}`;

  list.forEach((p, i) => {
    const card = productCard(p);
    card.classList.add("is-filtered");
    card.style.animationDelay = `${Math.min(i * 30, 300)}ms`;
    grid.appendChild(card);
  });
}

function setCategory(cat, scroll = true) {
  state.category = cat;
  chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === cat));
  renderCatalog();
  if (scroll) $("#catalogo").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

chips.forEach((chip) =>
  chip.addEventListener("click", () => setCategory(chip.dataset.filter))
);

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  renderCatalog();
});

$("#clear-filters").addEventListener("click", () => {
  state.query = "";
  state.category = "todos";
  searchInput.value = "";
  chips.forEach((c) => c.classList.toggle("is-active", c.dataset.filter === "todos"));
  renderCatalog();
  searchInput.focus();
});

/* Cards de serviços filtram o catálogo */
$$(".service-card[data-category]").forEach((card) => {
  card.addEventListener("click", () => setCategory(card.dataset.category));
});

/* Links do rodapé que levam a uma categoria */
$$("[data-goto-category]").forEach((link) => {
  link.addEventListener("click", () => setCategory(link.dataset.gotoCategory));
});

/* ---------- Carrinho ---------- */
const cartDrawer = $("#cart-drawer");
const cartOverlay = $("#cart-overlay");
const cartItemsEl = $("#cart-items");
const cartOpenBtn = $("#cart-open");
const cartCloseBtn = $("#cart-close");
const cartContinueBtn = $("#cart-continue");
const cartCountEl = $("#cart-count");
const cartTotalEl = $("#cart-total");
const cartBar = $("#cart-bar");
const cartBarCount = $("#cart-bar-count");
const cartBarTotal = $("#cart-bar-total");
const cartBarOpen = $("#cart-bar-open");

function cartTotalQty() {
  let n = 0;
  state.cart.forEach(({ qty }) => { n += qty; });
  return n;
}

function cartSubtotal() {
  let t = 0;
  state.cart.forEach(({ produto, qty }) => { t += produto.preco * qty; });
  return t;
}

function addToCart(id, btn) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;
  const entry = state.cart.get(id);
  if (entry) entry.qty += 1;
  else state.cart.set(id, { produto: product, qty: 1 });
  saveCart();
  updateCartUI();
  showToast(`${product.nome} adicionado ao pedido.`);

  if (btn) {
    btn.classList.add("is-added");
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg>
      Adicionado`;
    btn.setAttribute("aria-label", `${product.nome} já está no pedido`);
    setTimeout(() => {
      btn.classList.remove("is-added");
      btn.innerHTML = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        Adicionar`;
      btn.setAttribute("aria-label", `Adicionar ${product.nome} ao pedido`);
    }, 1400);
  }
}

function changeQty(id, delta) {
  const entry = state.cart.get(id);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) state.cart.delete(id);
  saveCart();
  updateCartUI();
}

function removeItem(id) {
  const entry = state.cart.get(id);
  if (!entry) return;
  state.cart.delete(id);
  saveCart();
  updateCartUI();
  showToast(`${entry.produto.nome} removido do pedido.`);
}

function renderCartItems() {
  cartItemsEl.innerHTML = "";
  if (!state.cart.size) {
    const empty = document.createElement("div");
    empty.className = "cart-empty";
    empty.innerHTML = `
      <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M22 32h20M32 22v20" opacity="0"/><path d="M32 20c-8 0-14 5-14 12s6 12 14 12 14-5 14-12-6-12-14-12z"/><path d="M24 30c2-3 5-5 8-5s6 2 8 5"/></svg>
      <h3>Seu pedido está vazio</h3>
      <p>Adicione produtos do catálogo para montar seu pedido.</p>`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn--primary";
    btn.textContent = "Ver catálogo";
    btn.addEventListener("click", closeCart);
    empty.appendChild(btn);
    cartItemsEl.appendChild(empty);
    return;
  }

  state.cart.forEach(({ produto, qty }) => {
    const item = document.createElement("div");
    item.className = "cart-item";
    item.dataset.id = produto.id;

    const thumbWrap = document.createElement("div");
    if (produto.imagem) {
      const img = document.createElement("img");
      img.className = "cart-item__thumb";
      img.src = produto.imagem;
      img.alt = "";
      img.loading = "lazy";
      img.addEventListener("error", () => {
        img.replaceWith(makeCartFallback());
      }, { once: true });
      thumbWrap.appendChild(img);
    } else {
      thumbWrap.appendChild(makeCartFallback());
    }

    const info = document.createElement("div");
    info.className = "cart-item__info";
    const name = document.createElement("p");
    name.className = "cart-item__name";
    name.textContent = produto.nome;
    const unit = document.createElement("p");
    unit.className = "cart-item__unit";
    unit.textContent = `${fmtBRL(produto.preco)} / ${produto.unidade} · preço de exemplo`;
    info.append(name, unit);

    const qtyCtrl = document.createElement("div");
    qtyCtrl.className = "cart-item__qty";
    const minus = document.createElement("button");
    minus.type = "button";
    minus.setAttribute("aria-label", `Diminuir quantidade de ${produto.nome}`);
    minus.textContent = "−";
    minus.addEventListener("click", () => changeQty(produto.id, -1));
    const out = document.createElement("output");
    out.textContent = String(qty);
    out.setAttribute("aria-label", `Quantidade: ${qty}`);
    const plus = document.createElement("button");
    plus.type = "button";
    plus.setAttribute("aria-label", `Aumentar quantidade de ${produto.nome}`);
    plus.textContent = "+";
    plus.addEventListener("click", () => changeQty(produto.id, 1));
    qtyCtrl.append(minus, out, plus);
    info.appendChild(qtyCtrl);

    const side = document.createElement("div");
    side.className = "cart-item__side";
    const sub = document.createElement("span");
    sub.className = "cart-item__subtotal";
    sub.textContent = fmtBRL(produto.preco * qty);
    const rm = document.createElement("button");
    rm.type = "button";
    rm.className = "cart-item__remove";
    rm.textContent = "Remover";
    rm.setAttribute("aria-label", `Remover ${produto.nome} do pedido`);
    rm.addEventListener("click", () => removeItem(produto.id));
    side.append(sub, rm);

    item.append(thumbWrap, info, side);
    cartItemsEl.appendChild(item);
  });
}

function makeCartFallback() {
  const fb = document.createElement("div");
  fb.className = "cart-item__thumb-fallback";
  fb.setAttribute("role", "img");
  fb.setAttribute("aria-label", "Imagem indisponível");
  fb.innerHTML = ICONS.box;
  return fb;
}

function updateCartUI() {
  const qty = cartTotalQty();
  const total = cartSubtotal();

  cartCountEl.textContent = String(qty);
  cartCountEl.classList.toggle("is-zero", qty === 0);
  cartTotalEl.textContent = fmtBRL(total);
  cartBarCount.textContent = `${qty} item${qty > 1 ? "s" : ""}`;
  cartBarTotal.textContent = fmtBRL(total);
  cartBar.hidden = qty === 0;
  document.body.classList.toggle("has-cart-bar", qty > 0 && window.innerWidth <= 860);

  renderCartItems();
  updateCheckoutVisibility();
}

/* ---------- Gaveta do carrinho ---------- */
let lastFocused = null;

function openCart() {
  lastFocused = document.activeElement;
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.hidden = false;
  requestAnimationFrame(() => cartOverlay.classList.add("is-open"));
  document.body.style.overflow = "hidden";
  cartOpenBtn.setAttribute("aria-expanded", "true");
  cartBarOpen.setAttribute("aria-expanded", "true");
  cartCloseBtn.focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartOverlay.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOpenBtn.setAttribute("aria-expanded", "false");
  cartBarOpen.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "";
  setTimeout(() => { cartOverlay.hidden = true; }, 300);
  if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
}

cartOpenBtn.addEventListener("click", openCart);
cartBarOpen.addEventListener("click", openCart);
cartBarOpen.setAttribute("aria-expanded", "false");
cartCloseBtn.addEventListener("click", closeCart);
cartContinueBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

/* Foco preso dentro da gaveta */
cartDrawer.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeCart(); return; }
  if (e.key !== "Tab") return;
  const focusables = $$(
    'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
    cartDrawer
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);
  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
});

/* ---------- Checkout ---------- */
const form = $("#checkout-form");
const fName = $("#f-name");
const fEndereco = $("#f-endereco");
const fBairro = $("#f-bairro");
const fObs = $("#f-obs");
const fPagamento = $("#f-pagamento");
const fieldEndereco = $("#field-endereco");
const fieldBairro = $("#field-bairro");
const errName = $("#err-name");
const errEndereco = $("#err-endereco");
const errBairro = $("#err-bairro");
const errRecebimento = $("#err-recebimento");

function selectedRecebimento() {
  const r = form.querySelector('input[name="recebimento"]:checked');
  return r ? r.value : null;
}

function updateCheckoutVisibility() {
  const hasItems = state.cart.size > 0;
  form.style.display = hasItems ? "" : "none";
  cartTotalEl.closest(".cart-total").style.display = hasItems ? "" : "none";
  $(".cart-note").style.display = hasItems ? "" : "none";
  cartContinueBtn.style.display = hasItems ? "" : "";
  /* Esconde o formulário visualmente quando vazio */
  const foot = cartDrawer.querySelector(".cart-drawer__foot");
  foot.style.display = hasItems ? "" : "flex";
}

function toggleEnderecoFields() {
  const isEntrega = selectedRecebimento() === "entrega";
  fieldEndereco.classList.toggle("is-hidden", !isEntrega);
  fieldBairro.classList.toggle("is-hidden", !isEntrega);
  fEndereco.required = isEntrega;
  fBairro.required = isEntrega;
  if (!isEntrega) {
    clearError(fEndereco, errEndereco);
    clearError(fBairro, errBairro);
  }
}

form.querySelectorAll('input[name="recebimento"]').forEach((r) =>
  r.addEventListener("change", () => {
    toggleEnderecoFields();
    clearError(null, errRecebimento);
  })
);

[fName, fEndereco, fBairro, fObs].forEach((input) => {
  input.addEventListener("input", () => {
    const map = { "f-name": errName, "f-endereco": errEndereco, "f-bairro": errBairro };
    const err = map[input.id];
    if (err && !err.hidden) validateField(input, err);
  });
});

function setError(input, errEl, msg) {
  errEl.textContent = msg;
  errEl.hidden = false;
  if (input) {
    input.setAttribute("aria-invalid", "true");
    const ids = (input.getAttribute("aria-describedby") || "").split(" ").filter(Boolean);
    if (!ids.includes(errEl.id)) input.setAttribute("aria-describedby", [...ids, errEl.id].join(" "));
  }
}

function clearError(input, errEl) {
  errEl.hidden = true;
  errEl.textContent = "";
  if (input) input.removeAttribute("aria-invalid");
}

function validateField(input, errEl) {
  if (!input) return true;
  const ok = input.value.trim().length > 0;
  if (ok) clearError(input, errEl);
  else setError(input, errEl, errEl.textContent || "Campo obrigatório.");
  return ok;
}

function validateCheckout() {
  let firstInvalid = null;
  const checks = [];

  if (!fName.value.trim()) {
    setError(fName, errName, "Informe seu nome para continuar.");
    checks.push(false);
    firstInvalid = firstInvalid || fName;
  } else clearError(fName, errName);

  const recebimento = selectedRecebimento();
  if (!recebimento) {
    setError(null, errRecebimento, "Escolha entrega ou retirada na loja.");
    checks.push(false);
  } else clearError(null, errRecebimento);

  if (recebimento === "entrega") {
    if (!fEndereco.value.trim()) {
      setError(fEndereco, errEndereco, "Informe o endereço completo para entrega.");
      checks.push(false);
      firstInvalid = firstInvalid || fEndereco;
    } else clearError(fEndereco, errEndereco);

    if (!fBairro.value.trim()) {
      setError(fBairro, errBairro, "Informe o bairro para entrega.");
      checks.push(false);
      firstInvalid = firstInvalid || fBairro;
    } else clearError(fBairro, errBairro);
  }

  if (firstInvalid) firstInvalid.focus();
  return checks.every(Boolean);
}

function buildWhatsAppMessage() {
  const name = fName.value.trim();
  const recebimento = selectedRecebimento();
  const isEntrega = recebimento === "entrega";
  const pagamento = fPagamento.value;
  const obs = fObs.value.trim();

  const lines = [];
  lines.push(`Olá, Recanto dos Pássaros! Meu nome é ${name}.`);
  lines.push("Quero fazer um pedido pelo catálogo online (demonstração — preços de exemplo, favor confirmar):");
  lines.push("");

  let i = 1;
  state.cart.forEach(({ produto, qty }) => {
    const unit = produto.preco;
    const sub = produto.preco * qty;
    lines.push(`${i}. ${produto.nome} — ${qty} x ${fmtBRL(unit)} = ${fmtBRL(sub)}`);
    i += 1;
  });

  lines.push("");
  lines.push(`Subtotal dos produtos: ${fmtBRL(cartSubtotal())}`);
  lines.push(`Forma de recebimento: ${isEntrega ? "Entrega" : "Retirada na loja"}`);
  if (isEntrega) {
    lines.push(`Endereço: ${fEndereco.value.trim()}`);
    lines.push(`Bairro: ${fBairro.value.trim()}`);
  }
  lines.push(`Forma de pagamento preferida: ${pagamento}`);
  if (obs) lines.push(`Observações: ${obs}`);
  lines.push("");
  lines.push("Podem confirmar a disponibilidade, a taxa de entrega e o valor final? Obrigado!");

  return lines.join("\n");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!state.cart.size) {
    showToast("Seu pedido está vazio. Adicione produtos antes de finalizar.");
    return;
  }
  if (!validateCheckout()) return;

  const msg = buildWhatsAppMessage();
  window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* ---------- Menu mobile ---------- */
const menuToggle = $("#menu-toggle");
const mainNav = $("#main-nav");

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu de navegação" : "Abrir menu de navegação");
});

mainNav.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && mainNav.classList.contains("is-open")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    menuToggle.focus();
  }
});

/* Fechar menu ao redimensionar para desktop */
window.addEventListener("resize", () => {
  if (window.innerWidth > 860 && mainNav.classList.contains("is-open")) {
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
  document.body.classList.toggle("has-cart-bar", state.cart.size > 0 && window.innerWidth <= 860);
});

/* ---------- Inicialização ---------- */
function init() {
  $("#year").textContent = String(new Date().getFullYear());
  loadCart();
  updateCartUI();
  renderCatalog();
  toggleEnderecoFields();
  document.body.classList.toggle("has-cart-bar", state.cart.size > 0 && window.innerWidth <= 860);
}

init();
