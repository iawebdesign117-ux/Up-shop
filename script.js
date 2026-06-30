
let products = [
{name:"Perfume Rosa", cat:"feminino"},
{name:"Perfume Gold", cat:"masculino"},
{name:"Perfume Fresh", cat:"unissex"},
{name:"Perfume Kids", cat:"infantil"}
];

let cart = [];

function renderProducts(filterCat=""){
let container = document.getElementById("products");
container.innerHTML="";
products.filter(p=>!filterCat||p.cat===filterCat)
.forEach((p,i)=>{
let div=document.createElement("div");
div.className="product";
div.innerHTML=`<h3>${p.name}</h3><button onclick="addCart(${i})">Adicionar</button>`;
container.appendChild(div);
});
}

function addCart(i){
cart.push(products[i]);
document.getElementById("cartCount").innerText=cart.length;
renderCart();
}

function renderCart(){
let list=document.getElementById("cartItems");
list.innerHTML="";
cart.forEach((c,i)=>{
let li=document.createElement("li");
li.innerText=c.name;
list.appendChild(li);
});
}

function toggleCart(){
document.getElementById("cart").classList.toggle("hidden");
}

function checkout(){
alert("Compra finalizada!");
cart=[];
document.getElementById("cartCount").innerText=0;
renderCart();
}

function filter(cat){
renderProducts(cat);
}

renderProducts();
