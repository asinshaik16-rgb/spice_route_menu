const menu = [
  {id:1,name:"Royal Paneer Tikka",category:"Starters",price:289,desc:"Char-grilled cottage cheese, smoky spices and mint chutney.",emoji:"🧀",tag:"CHEF'S PICK"},
  {id:2,name:"Crispy Corn Crunch",category:"Starters",price:219,desc:"Golden sweet corn tossed with chilli, herbs and a squeeze of lime.",emoji:"🌽"},
  {id:3,name:"Tandoori Chicken Wings",category:"Starters",price:329,desc:"Juicy wings with a bold tandoori glaze.",emoji:"🍗",tag:"POPULAR"},
  {id:4,name:"Cream of Mushroom Soup",category:"Soups",price:179,desc:"Silky mushroom soup finished with herbs and cracked pepper.",emoji:"🍲"},
  {id:5,name:"Tomato Basil Soup",category:"Soups",price:159,desc:"Slow-simmered tomato, fresh basil and a delicate cream swirl.",emoji:"🥣"},
  {id:6,name:"Classic Veg Biryani",category:"Biryani",price:279,desc:"Fragrant basmati, garden vegetables and whole aromatic spices.",emoji:"🍚",tag:"BESTSELLER"},
  {id:7,name:"Hyderabadi Chicken Dum Biryani",category:"Biryani",price:349,desc:"Dum-cooked chicken, saffron rice, fried onions and raita.",emoji:"🍛",tag:"SIGNATURE"},
  {id:8,name:"Royal Mutton Biryani",category:"Biryani",price:429,desc:"Tender mutton layered with long-grain rice and house masala.",emoji:"🍖"},
  {id:9,name:"Spice Route Feast Combo",category:"Combos",price:499,desc:"Chicken biryani, kebab, dessert and a refreshing drink.",emoji:"🍱",tag:"GREAT VALUE"},
  {id:10,name:"Veg Celebration Combo",category:"Combos",price:399,desc:"Paneer starter, veg biryani, raita and a mini dessert.",emoji:"🥗"},
  {id:11,name:"Royal Nawabi Platter",category:"Premium",price:799,desc:"A lavish selection of kebabs, biryani, breads and dips.",emoji:"👑",tag:"PREMIUM"},
  {id:12,name:"Saffron Malai Kofta",category:"Premium",price:389,desc:"Soft kofta in a rich, creamy saffron and cashew gravy.",emoji:"🍛"},
  {id:13,name:"Virgin Mint Mojito",category:"Mojitos",price:149,desc:"Fresh mint, lime, soda and a little sparkle.",emoji:"🍹"},
  {id:14,name:"Blue Lagoon Mojito",category:"Mojitos",price:169,desc:"A tropical citrus cooler with mint and blue curaçao flavour.",emoji:"🧊"},
  {id:15,name:"Mango Mint Cooler",category:"Mojitos",price:159,desc:"Ripe mango meets cool mint and fresh lime.",emoji:"🥭"},
  {id:16,name:"Belgian Chocolate Scoop",category:"Ice Cream",price:139,desc:"Deep chocolate indulgence with a smooth, creamy finish.",emoji:"🍨"},
  {id:17,name:"Mango Cheesecake Sundae",category:"Ice Cream",price:189,desc:"Mango ice cream, cheesecake bites and a crunchy topping.",emoji:"🍧"},
  {id:18,name:"Classic Vanilla Bean",category:"Ice Cream",price:119,desc:"A timeless scoop flecked with fragrant vanilla.",emoji:"🍦"}
];
const categories = ["All","Premium","Combos","Starters","Soups","Biryani","Mojitos","Ice Cream"];
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("spiceRouteCart") || "{}");
const money = n => "₹" + n.toLocaleString("en-IN");
const tabs = document.getElementById("categoryTabs");
const grid = document.getElementById("menuGrid");
const search = document.getElementById("searchInput");
function renderTabs(){
  tabs.innerHTML = categories.map(c=>`<button class="category-tab ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
  tabs.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderTabs();renderMenu();}));
}
function renderMenu(){
  const q=search.value.trim().toLowerCase();
  const shown=menu.filter(d=>(activeCategory==="All"||d.category===activeCategory)&&(d.name.toLowerCase().includes(q)||d.desc.toLowerCase().includes(q)));
  grid.innerHTML=shown.length?shown.map(d=>`<article class="dish-card"><div class="dish-visual"><span class="dish-emoji">${d.emoji}</span>${d.tag?`<span class="dish-tag">${d.tag}</span>`:""}<span class="dish-category">${d.category}</span></div><div class="dish-info"><div class="dish-title-row"><h3>${d.name}</h3><strong>${money(d.price)}</strong></div><p>${d.desc}</p><button class="add-btn" data-id="${d.id}">＋ Add to order</button></div></article>`).join(""):`<div class="no-results">No dishes found. Try another search.</div>`;
  grid.querySelectorAll(".add-btn").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.id),1)));
}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];localStorage.setItem("spiceRouteCart",JSON.stringify(cart));renderCart();}
function totals(){let subtotal=menu.reduce((s,d)=>s+d.price*(cart[d.id]||0),0);let tax=Math.round(subtotal*.05);return {subtotal,tax,total:subtotal+tax};}
function renderCart(){
  const host=document.getElementById("cartItems");const entries=menu.filter(d=>cart[d.id]);
  host.innerHTML=entries.length?entries.map(d=>`<div class="cart-row"><div><strong>${d.name}</strong><small>${money(d.price)} each</small></div><div class="qty-control"><button aria-label="Decrease ${d.name}" data-id="${d.id}" data-delta="-1">−</button><span>${cart[d.id]}</span><button aria-label="Increase ${d.name}" data-id="${d.id}" data-delta="1">＋</button></div><b>${money(d.price*cart[d.id])}</b></div>`).join(""):`<div class="empty-cart"><span>🥢</span><strong>Your table is waiting</strong><small>Add a dish to get started.</small></div>`;
  host.querySelectorAll(".qty-control button").forEach(b=>b.addEventListener("click",()=>changeQty(Number(b.dataset.id),Number(b.dataset.delta))));
  const t=totals();document.getElementById("subtotal").textContent=money(t.subtotal);document.getElementById("tax").textContent=money(t.tax);document.getElementById("total").textContent=money(t.total);document.getElementById("checkoutBtn").disabled=!entries.length;
}
document.getElementById("checkoutBtn").addEventListener("click",()=>{if(Object.keys(cart).length)location.href="billing.html";});
search.addEventListener("input",renderMenu);renderTabs();renderMenu();renderCart();