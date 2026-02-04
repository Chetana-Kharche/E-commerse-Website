/* ---------------- LOGIN ---------------- */
function registerUser() {
    let name = document.getElementById("name").value;
    localStorage.setItem("username", name);
    window.location.href = "index.html";
    return false;
}
// Redirect to login if user is not logged in
if (!localStorage.getItem("username") && window.location.pathname.includes("index.html")) {
    window.location.href = "login.html";
}

if (localStorage.getItem("username")) {
    let user = localStorage.getItem("username");
    let nameTag = document.getElementById("username");
    if (nameTag) {
        nameTag.innerText = "Welcome, " + user;
    }
}

/* ---------------- PRODUCTS ---------------- */
const products = [
    { id: 1, name: "Nike Air Max", price: 5999, image: "image1.png", category: "sports" },
    { id: 2, name: "Adidas Crocus", price: 4499, image: "image2.png", category: "home" },
    { id: 3, name: "Bata Flats", price: 3999, image: "image3.png", category: "womens" },
    { id: 4, name: "Puma Men's Shoe", price: 5299, image: "image.png", category: "mens" },
    { id: 5, name: "Nike Runner Pro", price: 6799, image: "image5.png", category: "sports" },
{ id: 6, name: "Adidas Street", price: 4899, image: "image6.png", category: "mens" },
{ id: 7, name: "Puma Slides", price: 1999, image: "image7.png", category: "home" },
{ id: 8, name: "Bata Heels", price: 3599, image: "image8.png", category: "womens" },
{ id: 9, name: "Campus Joggers", price: 2999, image: "image9.png", category: "sports" },
{ id: 10, name: "Reebok Flex Run", price: 5599, image: "image10.png", category: "sports" },
{ id: 11, name: "Skechers Go Walk", price: 4299, image: "image11.png", category: "mens" },
{ id: 12, name: "Crocs Classic", price: 2499, image: "image12.png", category: "home" },
{ id: 13, name: "Liberty Sandals", price: 1899, image: "image13.png", category: "home" },
{ id: 14, name: "Nike Air Zoom", price: 7199, image: "image14.png", category: "sports" },
{ id: 15, name: "Adidas UltraBoost", price: 8999, image: "image15.png", category: "sports" },
{ id: 16, name: "Puma Casuals", price: 3799, image: "image16.png", category: "mens" },
{ id: 17, name: "Bata Bellies", price: 2599, image: "image17.png", category: "womens" },
{ id: 18, name: "Metro Flats", price: 2299, image: "image18.png", category: "womens" },
{ id: 19, name: "Relaxo Flip Flops", price: 999, image: "image19.png", category: "home" },
{ id: 20, name: "Woodland Boots", price: 7499, image: "image20.png", category: "mens" }


];

const productList = document.getElementById("product-list");

function displayProducts(list) {
    if (!productList) return;

    productList.innerHTML = "";
    list.forEach(p => {
        productList.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${p.image}" class="card-img-top">
                <div class="card-body text-center">
                    <h5>${p.name}</h5>
                    <p>₹${p.price}</p>
                    <button class="btn btn-dark" onclick="addToCart(${p.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>`;
    });
}

function filterCategory(category) {
    if (category === "all") displayProducts(products);
    else displayProducts(products.filter(p => p.category === category));
}

displayProducts(products);

/* ---------------- CART LOGIC ---------------- */
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const product = products.find(p => p.id === productId);

    if (product) {
        cart.push(product);
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        alert("Item added to cart");
    }
}

/* ---------------- CART PAGE ---------------- */
function loadCart() {
    const cartItemsDiv = document.getElementById("cart-items");
    const totalDiv = document.getElementById("total");
    if (!cartItemsDiv) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cartItemsDiv.innerHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartItemsDiv.innerHTML = "<p class='text-center'>Your cart is empty</p>";
        totalDiv.innerText = "";
        return;
    }

    cart.forEach((item, index) => {
        total += item.price;
        cartItemsDiv.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card">
                <img src="${item.image}" class="card-img-top">
                <div class="card-body text-center">
                    <h5>${item.name}</h5>
                    <p>₹${item.price}</p>
                    <button class="btn btn-danger btn-sm" onclick="removeFromCart(${index})">
                        Remove
                    </button>
                </div>
            </div>
        </div>`;
    });

    totalDiv.innerText = "Total: ₹" + total;
}

/* ---------------- REMOVE ITEM ---------------- */
function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

/* ---------------- CART COUNT ---------------- */
function updateCartCount() {
    const countSpan = document.getElementById("cart-count");
    if (!countSpan) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    countSpan.innerText = cart.length;
}

/* ---------------- AUTO LOAD ---------------- */
updateCartCount();
loadCart();

function logoutUser() {
    localStorage.removeItem("username"); // remove login only
    window.location.href = "login.html"; // go back to login page
}
