console.log("JS Connected");

const searchInput = document.querySelector(".search input");
const products = document.querySelectorAll(".product-card");
const toast = document.getElementById("toast");

function showToast(message){

    if(!toast) return;

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(function(){
        toast.classList.remove("show");
    },2000);

}

if(searchInput){

    searchInput.addEventListener("keyup",function(){

        let value = searchInput.value.toLowerCase();

        products.forEach(function(product){

            let name = product.querySelector("h3").innerText.toLowerCase();

            if(name.includes(value)){
                product.style.display="block";
            }
            else{
                product.style.display="none";
            }

        });

    });

}

function startSlider(){

    const slides = window.innerWidth <= 768
        ? document.querySelectorAll(".mobile-banner")
        : document.querySelectorAll(".desktop-banner");

    if(slides.length===0) return;

    let currentSlide=0;

    slides.forEach(function(slide,index){

        slide.classList.remove("active");

        if(index===0){
            slide.classList.add("active");
        }

    });

    setInterval(function(){

        slides[currentSlide].classList.remove("active");

        currentSlide++;

        if(currentSlide>=slides.length){
            currentSlide=0;
        }

        slides[currentSlide].classList.add("active");

    },3000);

}

startSlider();

const wishlistButtons=document.querySelectorAll(".wishlist");

wishlistButtons.forEach(function(button){

    button.addEventListener("click",function(){

        if(button.innerText==="♡"){

            button.innerText="♥";
            button.style.color="red";

        }else{

            button.innerText="♡";
            button.style.color="#D79AB0";

        }

    });

});

const popup = document.getElementById("popup");
const popupImg = document.getElementById("popupImg");
const closePopup = document.getElementById("closePopup");

const filterCards = document.querySelectorAll(".filter-card");

filterCards.forEach(function(card){

    card.addEventListener("click",function(){

        const category = card.dataset.category;

        products.forEach(function(product){

            if(category==="all" || product.dataset.category===category){
                product.style.display="block";
            }
            else{
                product.style.display="none";
            }

        });

    });

});

const priceFilter = document.getElementById("priceFilter");

if(priceFilter){

    priceFilter.addEventListener("change",function(){

        const value = priceFilter.value;

        products.forEach(function(product){

            const price = parseInt(
                product.querySelector("p").innerText.replace("₹","")
            );

            if(value==="all"){
                product.style.display="block";
            }
            else if(value==="499-999" && price>=499 && price<=999){
                product.style.display="block";
            }
            else if(value==="1000-1999" && price>=1000 && price<=1999){
                product.style.display="block";
            }
            else if(value==="2000-2999" && price>=2000 && price<=2999){
                product.style.display="block";
            }
            else if(value==="3000-3999" && price>=3000 && price<=3999){
                product.style.display="block";
            }
            else if(value==="4000-4999" && price>=4000 && price<=4999){
                product.style.display="block";
            }
            else{
                product.style.display="none";
            }

        });

    });

}

const sortPrice = document.getElementById("sortPrice");
const productContainer = document.querySelector(".product-container");

if(sortPrice && productContainer){

    sortPrice.addEventListener("change",function(){

        const productArray = Array.from(products);

        productArray.sort(function(a,b){

            const priceA = parseInt(a.querySelector("p").innerText.replace("₹",""));
            const priceB = parseInt(b.querySelector("p").innerText.replace("₹",""));

            if(sortPrice.value==="low"){
                return priceA-priceB;
            }

            if(sortPrice.value==="high"){
                return priceB-priceA;
            }

            return 0;

        });

        productArray.forEach(function(product){
            productContainer.appendChild(product);
        });

    });

}

const darkMode = document.getElementById("darkMode");

if(darkMode){

    darkMode.addEventListener("click",function(){

        document.body.classList.toggle("dark");

        if(document.body.classList.contains("dark")){
            darkMode.innerText="☀️";
        }
        else{
            darkMode.innerText="🌙";
        }

    });

}

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit",function(e){

        e.preventDefault();

        const name=document.getElementById("name").value.trim();
        const email=document.getElementById("email").value.trim();
        const message=document.getElementById("message").value.trim();

        if(name==="" || email==="" || message===""){
            showToast("❌ Please fill all fields");
            return;
        }

        showToast("✅ Message Sent Successfully");
        contactForm.reset();

    });

}

const fadeElements=document.querySelectorAll(".fade");

function showOnScroll(){

    fadeElements.forEach(function(element){

        const top=element.getBoundingClientRect().top;

        if(top<window.innerHeight-100){
            element.classList.add("show");
        }

    });

}

window.addEventListener("scroll",showOnScroll);
showOnScroll();

const topBtn=document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll",function(){

        topBtn.style.display = window.scrollY>300 ? "block" : "none";

    });

    topBtn.addEventListener("click",function(){

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}

const menuIcon=document.getElementById("menuIcon");
const nav=document.querySelector("nav");

if(menuIcon && nav){

    menuIcon.addEventListener("click",function(){

        nav.classList.toggle("active");
        menuIcon.innerHTML = nav.classList.contains("active") ? "✖" : "☰";

    });

}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price, image){

    let existingProduct = cart.find(function(item){

        return item.name === name;

    });


    if(existingProduct){

        existingProduct.quantity++;

    }
    else{

        cart.push({

            name: name,
            price: Number(price),
            image: image,
            quantity: 1

        });

    }


    localStorage.setItem("cart", JSON.stringify(cart));


    updateCartCount();


    showToast("🛒 Product added to cart");

}
window.addToCart = addToCart;

function updateCartCount(){

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if(cartCount){
        cartCount.innerText = cart.length;
    }

}

updateCartCount();

function displayCart(){

    const cartItems = document.getElementById("cart-items");

    if(!cartItems) return;

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    cartItems.innerHTML = "";

    let total = 0;


    if(cart.length === 0){

        cartItems.innerHTML = "<h3>Your Cart is Empty 🛒</h3>";

    }else{


        cart.forEach(function(item,index){


            if(!item.quantity){
                item.quantity = 1;
            }


            total += Number(item.price) * item.quantity;


            cartItems.innerHTML += `

            <div class="cart-card">

                <img src="${item.image}" width="100">

                <h3>${item.name}</h3>

                <p>Price: ₹${item.price}</p>


                <button onclick="decreaseQty(${index})">
                    -
                </button>


                <span>${item.quantity}</span>


                <button onclick="increaseQty(${index})">
                    +
                </button>


                <p>
                    Total: ₹${item.price * item.quantity}
                </p>


                <button onclick="removeCart(${index})">
                    Remove
                </button>


            </div>

            `;


        });


        localStorage.setItem("cart", JSON.stringify(cart));

    }


    const totalPrice = document.getElementById("total-price");


    if(totalPrice){

        totalPrice.innerText = "Total: ₹" + total;

    }

}

window.displayCart = displayCart;

function increaseQty(index){

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}


function decreaseQty(index){

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}


window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;

function removeCart(index){

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index,1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();

}

window.removeCart = removeCart;

function goToCheckout(){

    cart = JSON.parse(localStorage.getItem("cart")) || [];

    if(cart.length === 0){

        alert("Your cart is empty!");
        return;

    }

    window.location.href = "checkout.html";

}

window.goToCheckout = goToCheckout;

function placeOrder(){

    const name = document.getElementById("name")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const address = document.getElementById("address")?.value.trim();

    if(!name || !phone || !address){

        alert("Please fill all details");
        return;

    }

    localStorage.removeItem("cart");

    cart = [];

    updateCartCount();

    window.location.href = "success.html";

}

window.placeOrder = placeOrder;

window.addEventListener("load",function(){

    updateCartCount();

    displayCart();

});

async function loadProducts(){

    try{

        const response = await fetch("http://localhost:5000/products");

        const products = await response.json();

        console.log(products);

        const container = document.querySelector(".product-container");

        if(!container) return;

        container.innerHTML = "";

        products.forEach(function(product){

            container.innerHTML += `

            <div class="product-card">

                <img src="images/${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>₹${product.price}</p>

                <button class="cart-btn"
onclick="viewProduct('${product.name}',${product.price},'images/${product.image}')">
    View Details
</button>

            </div>

            `;

        });

    }

    catch(error){

        console.log("Backend Error:",error);

    }

}

//loadProducts();

async function register(){

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;


    const response = await fetch("http://localhost:5000/register",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email,
            password
        })

    });


    const data = await response.json();

    alert(data.message);

    window.location.href="login.html";

}



async function login(){

    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;


    const response = await fetch("http://localhost:5000/login",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email,
            password
        })

    });


    const data = await response.json();


    if(data.success){

        alert(data.message);

        window.location.href="index.html";

    }
    else{

        alert(data.message);

    }

}


window.register = register;
window.login = login;

function viewProduct(name, price, image){

    localStorage.setItem("productName", name);
    localStorage.setItem("productPrice", price);
    localStorage.setItem("productImage", image);

    window.location.href = "products.html";

}

window.viewProduct = viewProduct;



let productName = document.getElementById("productName");

if(productName){

    document.getElementById("productName").innerText =
    localStorage.getItem("productName");

    document.getElementById("productPrice").innerText =
    "₹" + localStorage.getItem("productPrice");

    document.getElementById("productImage").src =
    localStorage.getItem("productImage");

}

let detailName = document.getElementById("productName");

if(detailName){

    detailName.innerText = localStorage.getItem("productName");

    document.getElementById("productPrice").innerText =
    "₹" + localStorage.getItem("productPrice");

    document.getElementById("productImage").src =
    localStorage.getItem("productImage");


    document.getElementById("addBtn").onclick = function(){

        addToCart(
            localStorage.getItem("productName"),
            localStorage.getItem("productPrice"),
            localStorage.getItem("productImage")
        );

    };

}