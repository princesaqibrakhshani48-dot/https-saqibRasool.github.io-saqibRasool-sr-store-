
async function loadJSON(url){ const res = await fetch(url); return res.json(); }

const state = {
  config: null,
  products: [],
  cart: {}
};

function saveCart(){ localStorage.setItem("cart", JSON.stringify(state.cart)); }
function loadCart(){ try{ state.cart = JSON.parse(localStorage.getItem("cart")) || {}; }catch{ state.cart = {}; } }
function cartCount(){ return Object.values(state.cart).reduce((a, x)=>a + x.qty, 0); }

function formatPrice(p){
  const sym = state.config?.currencySymbol || "Rs";
  return `${sym} ${Number(p).toLocaleString()}`;
}

function addToCart(pid){
  const prod = state.products.find(p=>p.id===pid);
  if(!prod) return;
  if(!state.cart[pid]) state.cart[pid] = { id: pid, qty: 0 };
  state.cart[pid].qty = Math.min((state.cart[pid].qty||0)+1, prod.stock || 9999);
  saveCart();
  document.getElementById("cart-badge").textContent = cartCount();
}

function render(products){
  const grid = document.getElementById("grid");
  grid.innerHTML = "";
  products.forEach(p=>{
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}"/>
      <div class="name">${p.name}</div>
      <div><small class="muted">${p.sku || ""}</small></div>
      <div class="price">${formatPrice(p.price)}</div>
      <p style="flex:1">${p.description || ""}</p>
      <button class="btn" data-id="${p.id}">Add to cart</button>
    `;
    grid.appendChild(card);
  });
  grid.querySelectorAll("button[data-id]").forEach(btn=>{
    btn.addEventListener("click", ()=> addToCart(btn.dataset.id));
  });
}

function attachSearch(){
  const input = document.getElementById("search");
  const reset = document.getElementById("reset");
  function run(){
    const q = input.value.trim().toLowerCase();
    const filtered = !q ? state.products : state.products.filter(p =>
      p.name.toLowerCase().includes(q) ||
      (p.description||"").toLowerCase().includes(q) ||
      (p.sku||"").toLowerCase().includes(q)
    );
    render(filtered);
  }
  input.addEventListener("input", run);
  reset.addEventListener("click", ()=>{ input.value=""; run(); });
  run();
}

async function main(){
  state.config = await loadJSON("site.config.json");
  state.products = await loadJSON("products.json");
  loadCart();
  document.getElementById("cart-badge").textContent = cartCount();
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("storeName").textContent = state.config.storeName || "My GitHub Store";
  document.documentElement.style.setProperty("--brand", state.config.brandColor || "#2f855a");
  document.documentElement.style.setProperty("--accent", state.config.accentColor || "#1a202c");
  attachSearch();
}
main();
