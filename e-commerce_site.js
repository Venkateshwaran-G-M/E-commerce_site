let cart = JSON.parse(localStorage.getItem("cart")) || [];
let user = JSON.parse(localStorage.getItem("user")) || null;

function updateCartCount() {
    let count = cart.reduce((total, item) => total + item.quantity, 0);
    let cartCount = document.getElementById("cartCount");
    if (cartCount) cartCount.innerText = count;
}

function displayProducts(productArray, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    productArray.forEach(product => {
        const productDiv = document.createElement("div");
        productDiv.className = "product";
        productDiv.onclick = () => showProductDetails(product.id);

        productDiv.innerHTML = `
            
            <h3>${product.name}</h3>
            <p>₹${product.price.toLocaleString()}</p>
            <div class="rating">⭐ ${product.rating}</div>
            <input type="number" id="qty-${product.id}" value="1" min="1">
            <button onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
        `;

        container.appendChild(productDiv);
    });
}

function displayFeaturedProducts() {
    const featured = products.slice(0, 4); // First 4 products as featured
    displayProducts(featured, "featuredList");
}

function addToCart(id) {
    let qty = parseInt(document.getElementById(`qty-${id}`).value);
    let existing = cart.find(item => item.id === id);

    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ id: id, quantity: qty });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added to cart!");
}

function searchProduct() {
    let value = document.getElementById("search").value.toLowerCase();
    let filtered = products.filter(p => p.name.toLowerCase().includes(value));
    displayProducts(filtered, "productList");
}

function filterCategory(category) {
    if (category === "all") {
        displayProducts(products, "productList");
    } else {
        let filtered = products.filter(p => p.category === category);
        displayProducts(filtered, "productList");
    }
}

function showProductDetails(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const details = document.getElementById("productDetails");
    details.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <p><strong>Price:</strong> ₹${product.price.toLocaleString()}</p>
        <p><strong>Rating:</strong> ⭐ ${product.rating}</p>
        <input type="number" id="detail-qty-${product.id}" value="1" min="1">
        <button onclick="addToCart(${product.id})">Add to Cart</button>
    `;

    document.getElementById("productModal").style.display = "block";
}

function showCartModal() {
    const cartItems = document.getElementById("cartItems");
    const totalPrice = document.getElementById("totalPrice");
    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        let product = products.find(p => p.id === item.id);
        let subtotal = product.price * item.quantity;
        total += subtotal;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${product.name}</h4>
                    <p>₹${product.price} x ${item.quantity} = ₹${subtotal}</p>
                </div>
                <button onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        `;
    });

    totalPrice.innerText = `Total: ₹${total.toLocaleString()}`;
    document.getElementById("cartModal").style.display = "block";
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    showCartModal();
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert("Checkout successful! (This is a demo)");
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    closeModal();
}

function toggleLoginModal() {
    const modal = document.getElementById("loginModal");
    const title = document.getElementById("loginTitle");
    const form = document.getElementById("loginForm");
    const status = document.getElementById("userStatus");
    const logoutBtn = document.getElementById("logoutBtn");

    if (user) {
        title.innerText = `Welcome, ${user.email}!`;
        form.style.display = "none";
        status.innerText = "";
        logoutBtn.style.display = "block";
    } else {
        title.innerText = "Login";
        form.style.display = "block";
        status.innerText = "";
        logoutBtn.style.display = "none";
    }

    modal.style.display = "block";
}

function login(event) {
    event.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Simple demo login
    if (email && password) {
        user = { email };
        localStorage.setItem("user", JSON.stringify(user));
        document.getElementById("loginBtn").innerText = "Profile";
        closeModal();
        alert("Logged in successfully!");
    } else {
        document.getElementById("userStatus").innerText = "Please enter valid credentials.";
    }
}

function logout() {
    user = null;
    localStorage.removeItem("user");
    document.getElementById("loginBtn").innerText = "Login";
    closeModal();
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
    document.getElementById("cartModal").style.display = "none";
    document.getElementById("loginModal").style.display = "none";
}

// Event listeners
document.getElementById("loginForm").addEventListener("submit", login);

// Initialize
displayFeaturedProducts();
displayProducts(products, "productList");
updateCartCount();

if (user) {
    document.getElementById("loginBtn").innerText = "Profile";
}