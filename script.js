const products = [
  {id:1,name:"K62 Sports Neckband",type:"Sports neckband",price:1600,image:"images/neckband-k62.png",desc:"Wireless neckband with in-line controls."},
  {id:2,name:"True Wireless Earbuds – Multi Colour",type:"Wireless earbuds",price:1500,image:"images/earbuds-multi-colour.png",desc:"Charging case shown in multiple colours."},
  {id:3,name:"Motorola-Style Wireless Earbuds",type:"Wireless earbuds",price:1500,image:"images/motorola-style-earbuds.png",desc:"Compact black earbuds and charging case."},
  {id:4,name:"G Pixel-Style Wireless Earbuds",type:"Wireless earbuds",price:1500,image:"images/g-pixel-style-earbuds.png",desc:"Black and grey colour options shown."},
  {id:5,name:"Wireless Earbuds – Black",type:"Wireless earbuds",price:1500,image:"images/wireless-earbuds-black.png",desc:"Black wireless earbuds with charging case."},
  {id:6,name:"Wireless Earbuds – Samsung-Style",type:"Wireless earbuds",price:1500,image:"images/wireless-earbuds-samsung-style.png",desc:"Wireless earbuds with compact case."},
  {id:7,name:"Wireless Earbuds – Red Case",type:"Wireless earbuds",price:1500,image:"images/wireless-earbuds-red-case.png",desc:"Black earbuds with a red charging case."}
];
const cart = {};
const grid = document.getElementById("productGrid");
const money = n => "Rs. " + n.toLocaleString("en-PK");
grid.innerHTML = products.map(p => `
  <article class="product-card">
    <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
    <div class="product-info">
      <h3>${p.name}</h3><p>${p.desc}</p>
      <div class="product-buy"><span class="price">${money(p.price)}</span>
      <button class="add-button" data-add="${p.id}">ADD TO CART +</button></div>
    </div>
  </article>`).join("");
grid.addEventListener("click", e => {
  const button = e.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  button.textContent = "ADDED ✓";
  setTimeout(() => button.textContent = "ADD TO CART +", 900);
});
function updateCart(){
  const entries = Object.entries(cart).filter(([,q])=>q>0);
  const count = entries.reduce((sum,[,q])=>sum+q,0);
  document.getElementById("cartCount").textContent = count;
  const wrap = document.getElementById("cartItems");
  if(!entries.length){wrap.innerHTML='<p class="empty-cart">Your cart is empty.</p>';}
  else {wrap.innerHTML=entries.map(([id,q])=>{
    const p=products.find(x=>x.id===Number(id));
    return `<div class="cart-row"><div><strong>${p.name}</strong><small>${money(p.price)} each</small></div><div class="quantity"><button data-change="${id}" data-delta="-1">−</button><span>${q}</span><button data-change="${id}" data-delta="1">+</button></div></div>`;
  }).join("");}
  const total=entries.reduce((sum,[id,q])=>sum+products.find(p=>p.id===Number(id)).price*q,0);
  document.getElementById("cartTotal").textContent=money(total);
}
document.getElementById("cartItems").addEventListener("click",e=>{
  const b=e.target.closest("[data-change]");if(!b)return;
  const id=Number(b.dataset.change);cart[id]=(cart[id]||0)+Number(b.dataset.delta);
  if(cart[id]<=0)delete cart[id];updateCart();
});
const openCart=()=>{document.body.classList.add("cart-visible");document.getElementById("cartPanel").setAttribute("aria-hidden","false");};
const closeCart=()=>{document.body.classList.remove("cart-visible");document.getElementById("cartPanel").setAttribute("aria-hidden","true");};
document.getElementById("cartOpen").addEventListener("click",openCart);
document.getElementById("cartClose").addEventListener("click",closeCart);
document.getElementById("cartBackdrop").addEventListener("click",closeCart);
document.getElementById("checkout").addEventListener("click",()=>{
  const entries=Object.entries(cart).filter(([,q])=>q>0);
  if(!entries.length){alert("Your cart is empty. Add a product first.");return;}
  const lines=entries.map(([id,q])=>{const p=products.find(x=>x.id===Number(id));return `${p.name} x ${q} = ${money(p.price*q)}`;});
  const total=entries.reduce((sum,[id,q])=>sum+products.find(p=>p.id===Number(id)).price*q,0);
  const message=`Hello Sana Traders! I would like to place an order:\n${lines.join("\n")}\nTotal: ${money(total)}\nPlease confirm availability, delivery charges and payment details.`;
  window.open("https://wa.me/923296963148?text="+encodeURIComponent(message),"_blank","noopener");
});
document.getElementById("year").textContent=new Date().getFullYear();
updateCart();