const order=JSON.parse(localStorage.getItem("spiceRouteLastOrder")||"null");
if(order){
 document.getElementById("thanksMessage").textContent=`Thank you, ${order.customerName}! Your order has been noted. We hope every bite brings a little happiness. Our team can't wait to serve you again.`;
 document.getElementById("orderNumber").textContent=`ORDER ${order.orderId} · TOTAL ${"₹"+order.total.toLocaleString("en-IN")}`;
}else{
 document.getElementById("orderNumber").textContent="WE LOOK FORWARD TO WELCOMING YOU.";
}