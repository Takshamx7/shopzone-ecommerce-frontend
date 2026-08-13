/* =========================================================
   ShopZone Shared App Logic
   Handles the common header, footer, cart count and homepage.
   ========================================================= */

const CART_STORAGE_KEY = "shopzoneCart";

/* ---------- Formatting helpers ---------- */
function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    }).format(value);
}

function getCart() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        const cart = savedCart ? JSON.parse(savedCart) : [];
        return Array.isArray(cart) ? cart : [];
    } catch (error) {
        console.error("Unable to read cart:", error);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateCartCount();
}

function getCartCount() {
    return getCart().reduce((total, item) => total + item.quantity, 0);
}

/* ---------- Shared header ---------- */
function renderHeader() {
    const headerContainer = document.getElementById("site-header");
    if (!headerContainer) return;

    const currentPage = document.body.dataset.page || "";

    headerContainer.innerHTML = `
        <header class="site-header">
            <div class="container header-main">
                <a class="brand" href="index.html" aria-label="ShopZone home">
                    <span class="brand-mark">S</span>
                    <span>ShopZone</span>
                </a>

                <form id="header-search-form" class="header-search">
                    <input
                        id="header-search-input"
                        type="search"
                        placeholder="Search products..."
                        aria-label="Search products"
                    >
                    <button class="search-button" type="submit" aria-label="Search">⌕</button>
                </form>

                <div class="header-actions">
                    <a class="header-action" href="#" id="account-demo">
                        <small>Hello,</small>
                        <strong>Sign in</strong>
                    </a>
                    <a class="header-action cart-link" href="cart.html" aria-label="Shopping cart">
                        <span class="cart-icon">🛒</span>
                        <strong>Cart (<span class="cart-count">0</span>)</strong>
                    </a>
                </div>
            </div>

            <nav class="nav-bar">
                <div class="container nav-inner">
                    <a class="nav-link ${currentPage === "home" ? "active" : ""}" href="index.html">Home</a>
                    <a class="nav-link ${currentPage === "products" ? "active" : ""}" href="products.html">All Products</a>
                    <a class="nav-link" href="products.html?category=Electronics">Electronics</a>
                    <a class="nav-link" href="products.html?category=Fashion">Fashion</a>
                    <a class="nav-link" href="products.html?category=Home">Home</a>
                    <a class="nav-link" href="products.html?category=Books">Books</a>
                    <a class="nav-link" href="products.html?sort=discount">Deals</a>
                </div>
            </nav>
        </header>
    `;

    const searchForm = document.getElementById("header-search-form");
    const searchInput = document.getElementById("header-search-input");

    searchForm.addEventListener("submit", event => {
        event.preventDefault();
        const query = searchInput.value.trim();

        if (!query) {
            window.location.href = "products.html";
            return;
        }

        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    });

    document.getElementById("account-demo").addEventListener("click", event => {
        event.preventDefault();
        showToast("Login is a frontend demo feature in this project.");
    });

    updateCartCount();
}

function updateCartCount() {
    document.querySelectorAll(".cart-count").forEach(element => {
        element.textContent = getCartCount();
    });
}

/* ---------- Shared footer ---------- */
function renderFooter() {
    const footerContainer = document.getElementById("site-footer");
    if (!footerContainer) return;

    footerContainer.innerHTML = `
        <footer class="site-footer">
            <div class="container footer-top">
                <div class="footer-brand">
                    <a class="brand" href="index.html">
                        <span class="brand-mark">S</span>
                        <span>ShopZone</span>
                    </a>
                    <p>
                        ShopZone is an Amazon-inspired e-commerce frontend created
                        for educational and portfolio purposes.
                    </p>
                </div>

                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <a href="index.html">Home</a>
                    <a href="products.html">Products</a>
                    <a href="cart.html">Cart</a>
                    <a href="index.html#about">About</a>
                </div>

                <div class="footer-column">
                    <h3>Customer Service</h3>
                    <a href="#" class="demo-link">Help</a>
                    <a href="#" class="demo-link">Returns</a>
                    <a href="#" class="demo-link">Contact</a>
                </div>

                <div class="footer-column">
                    <h3>Social</h3>
                    <a href="https://github.com/" target="_blank" rel="noopener">GitHub</a>
                    <a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn</a>
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram</a>
                </div>
            </div>

            <div class="footer-bottom">
                <div class="container">
                    © 2026 ShopZone. Developed as an MCA student project.
                </div>
            </div>
        </footer>
    `;

    footerContainer.querySelectorAll(".demo-link").forEach(link => {
        link.addEventListener("click", event => {
            event.preventDefault();
            showToast("This link is a frontend demonstration.");
        });
    });
}

/* ---------- Product card component ---------- */
function createProductCard(product) {
    return `
        <article class="product-card">
            <a href="product.html?id=${product.id}" class="product-image-wrap" aria-label="View ${product.name}">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <span class="discount-badge">${product.discount}% OFF</span>
            </a>

            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <a href="product.html?id=${product.id}" class="product-name">${product.name}</a>

                <div class="product-rating">
                    <span class="stars">${renderStars(product.rating)}</span>
                    <span>${product.rating}</span>
                    <span class="review-count">(${product.reviews.toLocaleString("en-IN")})</span>
                </div>

                <div class="price-row">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    <span class="original-price">${formatCurrency(product.originalPrice)}</span>
                </div>
                <span class="discount-text">${product.discount}% off</span>

                <div class="card-actions">
                    <button
                        class="btn btn-small add-to-cart"
                        type="button"
                        data-product-id="${product.id}"
                    >
                        Add to Cart
                    </button>
                    <a class="btn btn-outline btn-small" href="product.html?id=${product.id}">
                        View Details
                    </a>
                </div>
            </div>
        </article>
    `;
}

function renderStars(rating) {
    const rounded = Math.round(rating);
    return "★".repeat(rounded) + "☆".repeat(5 - rounded);
}

/* ---------- Cart action ---------- */
function addToCart(productId, quantity = 1) {
    const product = getProductById(productId);

    if (!product) {
        showToast("Product could not be found.");
        return;
    }

    const cart = getCart();
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            quantity: quantity
        });
    }

    saveCart(cart);
    showToast(`${product.name} added to cart.`);
}

function attachAddToCartEvents(container = document) {
    container.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", event => {
            event.preventDefault();
            addToCart(Number(button.dataset.productId));
        });
    });
}

/* ---------- Toast message ---------- */
let toastTimer;

function showToast(message) {
    let toast = document.getElementById("shopzone-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "shopzone-toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2400);
}

/* ---------- Homepage rendering ---------- */
function renderHomePage() {
    const categoryGrid = document.getElementById("category-grid");
    const dealsGrid = document.getElementById("deals-grid");
    const featuredGrid = document.getElementById("featured-grid");

    if (!categoryGrid || !dealsGrid || !featuredGrid) return;

    const categories = [
        { name: "Electronics", icon: "💻" },
        { name: "Mobiles", icon: "📱" },
        { name: "Fashion", icon: "👕" },
        { name: "Home", icon: "🏠" },
        { name: "Books", icon: "📚" },
        { name: "Beauty", icon: "✨" },
        { name: "Sports", icon: "🏃" },
        { name: "Grocery", icon: "🛒" }
    ];

    categoryGrid.innerHTML = categories.map(category => `
        <a class="category-card" href="products.html?category=${encodeURIComponent(category.name)}">
            <span class="category-icon">${category.icon}</span>
            <strong>${category.name}</strong>
            <small>Shop now →</small>
        </a>
    `).join("");

    const deals = [...PRODUCTS]
        .sort((a, b) => b.discount - a.discount)
        .slice(0, 4);

    const featured = [...PRODUCTS]
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 8);

    dealsGrid.innerHTML = deals.map(createProductCard).join("");
    featuredGrid.innerHTML = featured.map(createProductCard).join("");

    attachAddToCartEvents(dealsGrid);
    attachAddToCartEvents(featuredGrid);
}

/* ---------- Start shared app ---------- */
document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    renderHomePage();
});
