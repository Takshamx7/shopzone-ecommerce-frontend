/* =========================================================
   ShopZone Product Details Page
   Reads ?id=PRODUCT_ID and renders the selected product.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const detailsContainer = document.getElementById("product-details");
    const relatedContainer = document.getElementById("related-products");

    if (!detailsContainer) return;

    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));
    const product = getProductById(productId);

    /* Handle an invalid or missing product ID. */
    if (!product) {
        detailsContainer.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">⚠️</div>
                <h2>Product not found</h2>
                <p>The product ID is missing or does not exist.</p>
                <a class="btn btn-primary" href="products.html">Browse Products</a>
            </div>
        `;
        relatedContainer.innerHTML = "";
        return;
    }

    document.title = `${product.name} | ShopZone`;

    detailsContainer.innerHTML = `
        <section class="product-detail-card">
            <div class="detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="detail-info">
                <span class="eyebrow">${product.category}</span>
                <h1>${product.name}</h1>

                <div class="detail-meta">
                    <span class="rating-pill">${product.rating} ★</span>
                    <span>${product.reviews.toLocaleString("en-IN")} ratings & reviews</span>
                </div>

                <div class="detail-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    <span class="original-price">${formatCurrency(product.originalPrice)}</span>
                    <span class="discount-text">${product.discount}% off</span>
                </div>

                <p class="detail-description">${product.description}</p>

                <div class="offer-box">
                    <h3>Available Offers</h3>
                    <ul class="offer-list">
                        <li>Extra 5% off on selected demo orders.</li>
                        <li>Free standard delivery on eligible products.</li>
                        <li>Frontend-only offer simulation for this project.</li>
                    </ul>
                </div>

                <div>
                    <strong>Quantity</strong>
                    <div class="quantity-control">
                        <button id="detail-minus" type="button" aria-label="Decrease quantity">−</button>
                        <span id="detail-quantity">1</span>
                        <button id="detail-plus" type="button" aria-label="Increase quantity">+</button>
                    </div>
                </div>

                <div class="detail-actions">
                    <button id="detail-add-cart" class="btn btn-primary" type="button">Add to Cart</button>
                    <button id="buy-now" class="btn btn-dark" type="button">Buy Now</button>
                </div>

                <div class="delivery-box">
                    <div>🚚 <strong>Delivery:</strong> Free standard delivery on eligible orders.</div>
                    <div>↩️ <strong>Returns:</strong> Demo return policy for portfolio presentation.</div>
                    <div>🔒 <strong>Payments:</strong> No real payment is processed.</div>
                </div>

                <div class="specifications">
                    <h3>Product Specifications</h3>
                    <table class="spec-table">
                        <tbody>
                            ${Object.entries(product.specifications).map(([key, value]) => `
                                <tr>
                                    <td>${key}</td>
                                    <td>${value}</td>
                                </tr>
                            `).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    `;

    let quantity = 1;
    const quantityElement = document.getElementById("detail-quantity");

    function updateQuantity(value) {
        quantity = Math.max(1, Math.min(10, value));
        quantityElement.textContent = quantity;
    }

    document.getElementById("detail-minus").addEventListener("click", () => {
        updateQuantity(quantity - 1);
    });

    document.getElementById("detail-plus").addEventListener("click", () => {
        updateQuantity(quantity + 1);
    });

    document.getElementById("detail-add-cart").addEventListener("click", () => {
        addToCart(product.id, quantity);
    });

    document.getElementById("buy-now").addEventListener("click", () => {
        addToCart(product.id, quantity);
        window.location.href = "cart.html#checkout";
    });

    /* Show products from the same category, excluding the current product. */
    const relatedProducts = PRODUCTS
        .filter(item => item.category === product.category && item.id !== product.id)
        .slice(0, 4);

    relatedContainer.innerHTML = relatedProducts.length
        ? relatedProducts.map(createProductCard).join("")
        : `<p>No related products available.</p>`;

    attachAddToCartEvents(relatedContainer);
});
