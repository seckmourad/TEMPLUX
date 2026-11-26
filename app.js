// إعدادات المتجر: عدّل رقم واتساب أدناه إلى رقم إدارة TEMPLUX مع مفتاح الدولة، دون علامة +
const STORE_WHATSAPP = "222XXXXXXXX";

const products = [
  {id:1,name:"شحن PUBG Mobile UC",type:"digital",description:"مثال توضيحي — غيّر الباقة والسعر قبل النشر.",price:500,icon:"UC"},
  {id:2,name:"شحن TikTok Coins",type:"digital",description:"مثال توضيحي — أضف تفاصيل الباقة المطلوبة.",price:300,icon:"TT"},
  {id:3,name:"شحن Free Fire",type:"digital",description:"مثال توضيحي — غيّر الباقة والسعر قبل النشر.",price:250,icon:"FF"},
  {id:4,name:"سماعة لاسلكية",type:"physical",description:"منتج مادي تجريبي — أضف الصورة والمواصفات.",price:1200,icon:"♪"},
  {id:5,name:"حافظة هاتف",type:"physical",description:"منتج مادي تجريبي — أضف الألوان والموديلات.",price:350,icon:"▣"},
  {id:6,name:"شاحن سريع",type:"physical",description:"منتج مادي تجريبي — أضف النوع والتوافق.",price:700,icon:"⚡"}
];
let cart=[];
const money=n=>new Intl.NumberFormat("fr-FR").format(n)+" MRU";
const grid=document.getElementById("product-grid");
function renderProducts(filter="all"){
  grid.innerHTML="";
  products.filter(p=>filter==="all"||p.type===filter).forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<div class="product-art">${p.icon}</div><div class="product-info"><p class="product-type">${p.type==="digital"?"منتج رقمي":"منتج مادي"}</p><h3>${p.name}</h3><p>${p.description}</p><div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-button" data-id="${p.id}">أضف إلى السلة</button></div></div>`;
    grid.appendChild(card);
  });
}
function renderCart(){
  document.getElementById("cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);
  const box=document.getElementById("cart-items");
  if(!cart.length){box.innerHTML='<p class="empty">السلة فارغة حالياً.</p>';}
  else box.innerHTML=cart.map(x=>`<div class="cart-line"><div><strong>${x.name}</strong><small>${money(x.price)} × ${x.qty}</small></div><div class="qty"><button data-minus="${x.id}">−</button><span>${x.qty}</span><button data-plus="${x.id}">+</button></div></div>`).join("");
  document.getElementById("cart-total").textContent=money(cart.reduce((s,x)=>s+x.price*x.qty,0));
}
function openCart(){document.getElementById("cart-panel").classList.add("open");document.getElementById("overlay").classList.add("show")}
function closeCart(){document.getElementById("cart-panel").classList.remove("open");document.getElementById("overlay").classList.remove("show")}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-id]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.id));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});renderCart();});
document.getElementById("cart-items").addEventListener("click",e=>{const plus=e.target.dataset.plus,minus=e.target.dataset.minus;if(plus){cart.find(x=>x.id===Number(plus)).qty++}if(minus){const item=cart.find(x=>x.id===Number(minus));item.qty--;if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id)}renderCart()});
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)}));
document.getElementById("open-cart").addEventListener("click",openCart);document.getElementById("close-cart").addEventListener("click",closeCart);document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkout-form").addEventListener("submit",e=>{
  e.preventDefault();if(!cart.length){alert("أضف منتجاً إلى السلة أولاً.");return}
  if(STORE_WHATSAPP.includes("X")){alert("قبل استقبال الطلبات، أضف رقم واتساب المتجر في ملف app.js مكان 222XXXXXXXX.");return}
  const name=document.getElementById("customer-name").value.trim(),phone=document.getElementById("customer-phone").value.trim(),payment=document.getElementById("payment-method").value;
  const lines=cart.map(x=>`- ${x.name} × ${x.qty}: ${money(x.price*x.qty)}`).join("%0A");
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const msg=`طلب جديد من TEMPLUX%0Aالاسم: ${encodeURIComponent(name)}%0Aهاتف الزبون: ${encodeURIComponent(phone)}%0Aطريقة الدفع: ${encodeURIComponent(payment)}%0Aالمنتجات:%0A${lines}%0Aالمجموع: ${encodeURIComponent(money(total))}`;
  window.open(`https://wa.me/${STORE_WHATSAPP}?text=${msg}`,"_blank");
});
document.getElementById("year").textContent=new Date().getFullYear();renderProducts();renderCart();
