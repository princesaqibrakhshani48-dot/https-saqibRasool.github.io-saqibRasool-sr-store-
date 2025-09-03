
async function loadJSON(url){ const res = await fetch(url); return res.json(); }

const state = { config:null, products:[], cart:{} };

function loadCart(){ try{ state.cart = JSON.parse(localStorage.getItem("cart")) || {}; }catch{ state.cart = {}; } }
function saveCart(){ localStorage.setItem("cart", JSON.stringify(state.cart)); }
function formatPrice(p){ const sym = state.config?.currencySymbol || "Rs"; return `${sym} ${Number(p).toLocaleString()}`; }

function findProduct(id){ return state.products.find(p=>p.id===id); }

function recalc(){
  const tbody = document.getElementById("cart-rows");
  const table = document.getElementById("cart-table");
  const empty = document.getElementById("cart-empty");
  tbody.innerHTML = "";
  let total = 0;
  const ids = Object.keys(state.cart);
  if(ids.length===0){ table.style.display="none"; empty.style.display="block"; return; }
  table.style.display="table"; empty.style.display="none";
  ids.forEach(id=>{
    const item = state.cart[id];
    const p = findProduct(id);
    if(!p) return;
    const sub = p.price * item.qty;
    total += sub;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${p.name}</strong><br><small class="muted">${p.sku || ""}</small></td>
      <td>${formatPrice(p.price)}</td>
      <td class="qty">
        <button data-act="dec" data-id="${id}">-</button>
        <span>${item.qty}</span>
        <button data-act="inc" data-id="${id}">+</button>
      </td>
      <td>${formatPrice(sub)}</td>
      <td><button data-act="del" data-id="${id}">Remove</button></td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById("cart-total").textContent = formatPrice(total);
  tbody.querySelectorAll("button").forEach(b=> b.addEventListener("click", onRowBtn));
}

function onRowBtn(e){
  const id = e.target.dataset.id;
  const act = e.target.dataset.act;
  const p = findProduct(id);
  if(!p) return;
  if(act==="inc"){ state.cart[id].qty = Math.min((state.cart[id].qty||0)+1, p.stock || 9999); }
  if(act==="dec"){ state.cart[id].qty = Math.max((state.cart[id].qty||0)-1, 0); if(state.cart[id].qty===0) delete state.cart[id]; }
  if(act==="del"){ delete state.cart[id]; }
  saveCart(); recalc();
}

function buildOrderSummary(){
  const lines = [];
  lines.push(`Order for ${state.config.storeName}`);
  lines.push(`--------------------------------`);
  let total = 0;
  Object.entries(state.cart).forEach(([id, item])=>{
    const p = findProduct(id); if(!p) return;
    const sub = p.price * item.qty; total += sub;
    lines.push(`${p.name} x ${item.qty} = ${formatPrice(sub)}`);
  });
  lines.push(`Total: ${formatPrice(total)}`);
  return { text: lines.join("\n"), total };
}

function whatsappCheckout(){
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();
  if(!name || !phone || !address){ alert("Please fill name, phone and address."); return; }
  const { text } = buildOrderSummary();
  const customer = `\n\nCustomer:\nName: ${name}\nPhone: ${phone}\nAddress: ${address}${notes?`\nNotes: ${notes}`:""}`;
  const message = encodeURIComponent(text + customer);
  const wa = `https://wa.me/${state.config.whatsAppNumber}?text=${message}`;
  window.open(wa, "_blank");
}

function copySummary(){
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();
  const { text } = buildOrderSummary();
  const customer = `\n\nCustomer:\nName: ${name}\nPhone: ${phone}\nAddress: ${address}${notes?`\nNotes: ${notes}`:""}`;
  navigator.clipboard.writeText(text + customer).then(()=>{
    alert("Order summary copied. Paste in WhatsApp if popup was blocked.");
  });
}

async function main(){
  state.config = await loadJSON("site.config.json");
  state.products = await loadJSON("products.json");
  loadCart();
  document.getElementById("year").textContent = new Date().getFullYear();
  document.getElementById("storeName").textContent = state.config.storeName || "My GitHub Store";
  document.getElementById("btn-wa").addEventListener("click", whatsappCheckout);
  document.getElementById("btn-copy").addEventListener("click", copySummary);
  recalc();
}
main();
