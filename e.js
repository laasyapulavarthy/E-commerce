const products = [
  {id:1,name:'Wireless Headphones',price:1299,emoji:'🎧',category:'Electronics',badge:'Best Seller'},
  {id:2,name:'Running Shoes',price:2499,emoji:'👟',category:'Fashion',badge:'New'},
  {id:3,name:'Coffee Maker',price:3499,emoji:'☕',category:'Home',badge:'Sale'},
  {id:4,name:'Yoga Mat',price:799,emoji:'🧘',category:'Sports',badge:''},
  {id:5,name:'Backpack',price:1599,emoji:'🎒',category:'Fashion',badge:'New'},
  {id:6,name:'Smartwatch',price:4999,emoji:'⌚',category:'Electronics',badge:'Best Seller'},
  {id:7,name:'Sunglasses',price:899,emoji:'🕶️',category:'Fashion',badge:''},
  {id:8,name:'Blender',price:1999,emoji:'🥤',category:'Home',badge:'Sale'},
  {id:9,name:'Dumbbell Set',price:2199,emoji:'🏋️',category:'Sports',badge:''},
  {id:10,name:'Desk Lamp',price:649,emoji:'💡',category:'Home',badge:''},
  {id:11,name:'Phone Stand',price:349,emoji:'📱',category:'Electronics',badge:''},
  {id:12,name:'Water Bottle',price:499,emoji:'💧',category:'Sports',badge:'New'}
];

let cart = [];

let orders = [
{
id:'#ORD-1001',
items:'Wireless Headphones x1',
total:'₹1,299',
status:'Delivered',
date:'15 Jun 2026'
},
{
id:'#ORD-1002',
items:'Running Shoes x1, Yoga Mat x2',
total:'₹4,097',
status:'Shipped',
date:'18 Jun 2026'
}
];

let user = null;
let users = [];
let activeCategory = "All";

function showPage(page){

document.querySelectorAll(".page")
.forEach(p=>p.classList.remove("active"));

document.getElementById("page-"+page)
.classList.add("active");

document.querySelectorAll(".nav-links button")
.forEach(btn=>btn.classList.remove("active"));

const navBtn=document.getElementById("nav-"+page);

if(navBtn){
navBtn.classList.add("active");
}

if(page==="cart"){
renderCart();
}

if(page==="orders"){
renderOrders();
}

}

function renderProductCard(product){

return `
<div class="product-card">

<div class="product-img">
${product.emoji}
</div>

<div class="product-info">

${product.badge ?
`<span class="product-badge">${product.badge}</span>`
: ""}

<p class="product-name">
${product.name}
</p>

<p class="product-price">
₹${product.price.toLocaleString()}
</p>

<button
class="add-btn"
onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>
</div>
`;

}

document.getElementById("featured-grid").innerHTML =
products
.slice(0,4)
.map(renderProductCard)
.join("");

const categories = [
"All",
...new Set(products.map(p=>p.category))
];

document.getElementById("cat-tabs").innerHTML =
categories.map(cat=>`
<button
class="cat-btn ${cat==="All"?"active":""}"
onclick="setCategory('${cat}')">
${cat}
</button>
`).join("");

function setCategory(category){

activeCategory = category;

document.querySelectorAll(".cat-btn")
.forEach(btn=>{
btn.classList.toggle(
"active",
btn.textContent===category
);
});

filterProducts();

}
function filterProducts(){

const query =
document.getElementById("search-input")
.value.toLowerCase();

const filtered = products.filter(product=>{

const matchCategory =
activeCategory==="All" ||
product.category===activeCategory;

const matchSearch =
product.name.toLowerCase().includes(query) ||
product.category.toLowerCase().includes(query);

return matchCategory && matchSearch;

});

document.getElementById("shop-grid").innerHTML =
filtered.map(renderProductCard).join("");

}

filterProducts();

function addToCart(id){

const product =
products.find(p=>p.id===id);

const existing =
cart.find(item=>item.id===id);

if(existing){
existing.qty++;
}else{
cart.push({
...product,
qty:1
});
}

updateCartCount();

showToast(product.name+" added!");

}

function updateCartCount(){

const total =
cart.reduce(
(sum,item)=>sum+item.qty,
0
);

document.getElementById("cart-count")
.textContent = total;

}

function renderCart(){

const container =
document.getElementById(
"cart-items-container"
);

if(cart.length===0){

container.innerHTML=`
<div class="cart-empty">
<h3>Your cart is empty</h3>
</div>
`;

return;
}

let subtotal=0;

container.innerHTML =
cart.map(item=>{

subtotal += item.price*item.qty;

return `
<div class="cart-item">

<div class="cart-item-emoji">
${item.emoji}
</div>

<div class="cart-item-info">
<h4>${item.name}</h4>
<p>₹${item.price}</p>
</div>

<div class="qty-ctrl">

<button
class="qty-btn"
onclick="changeQty(${item.id},-1)">
-
</button>

<span>${item.qty}</span>

<button
class="qty-btn"
onclick="changeQty(${item.id},1)">
+
</button>

</div>

</div>
`;
}).join("");

container.innerHTML += `
<div class="cart-summary">

<div class="summary-row">
<span>Subtotal</span>
<span>₹${subtotal}</span>
</div>

<div class="summary-total">
<span>Total</span>
<span>₹${subtotal}</span>
</div>

<button
class="checkout-btn"
onclick="placeOrder()">
Checkout
</button>

</div>
`;

}

function changeQty(id,value){

const item =
cart.find(i=>i.id===id);

if(!item) return;

item.qty += value;

if(item.qty<=0){
cart =
cart.filter(i=>i.id!==id);
}

updateCartCount();
renderCart();

}