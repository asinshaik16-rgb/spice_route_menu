const menuPrices = {
  1:["Royal Paneer Tikka",289],2:["Crispy Corn Crunch",219],3:["Tandoori Chicken Wings",329],4:["Cream of Mushroom Soup",179],5:["Tomato Basil Soup",159],6:["Classic Veg Biryani",279],7:["Hyderabadi Chicken Dum Biryani",349],8:["Royal Mutton Biryani",429],9:["Spice Route Feast Combo",499],10:["Veg Celebration Combo",399],11:["Royal Nawabi Platter",799],12:["Saffron Malai Kofta",389],13:["Virgin Mint Mojito",149],14:["Blue Lagoon Mojito",169],15:["Mango Mint Cooler",159],16:["Belgian Chocolate Scoop",139],17:["Mango Cheesecake Sundae",189],18:["Classic Vanilla Bean",119]
};
const cart=JSON.parse(localStorage.getItem("spiceRouteCart")||"{}");
const money=n=>"₹"+n.toLocaleString("en-IN");
const entries=Object.entries(cart).filter(([id,qty])=>menuPrices[id]&&qty>0);
if(!entries.length){location.replace("index.html");}
const subtotal=entries.reduce((s,[id,qty])=>s+menuPrices[id][1]*qty,0),tax=Math.round(subtotal*.05),total=subtotal+tax;
document.getElementById("billingItems").innerHTML=entries.map(([id,qty])=>`<div class="invoice-item"><span>${menuPrices[id][0]} <small>× ${qty}</small></span><strong>${money(menuPrices[id][1]*qty)}</strong></div>`).join("");
document.getElementById("billingSubtotal").textContent=money(subtotal);document.getElementById("billingTax").textContent=money(tax);document.getElementById("billingTotal").textContent=money(total);
document.getElementById("billingForm").addEventListener("submit",e=>{
 e.preventDefault();if(!e.currentTarget.reportValidity())return;
 const data=Object.fromEntries(new FormData(e.currentTarget).entries());
 const order={...data,items:entries.map(([id,qty])=>({name:menuPrices[id][0],qty,price:menuPrices[id][1]})),subtotal,tax,total,orderId:"SR"+Date.now().toString().slice(-6),createdAt:new Date().toISOString()};
 localStorage.setItem("spiceRouteLastOrder",JSON.stringify(order));localStorage.removeItem("spiceRouteCart");location.href="thankyou.html";
});