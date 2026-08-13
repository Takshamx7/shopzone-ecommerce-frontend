/* =========================================================
   ShopZone Cart Page
   Handles localStorage cart rendering, quantity changes,
   totals and the frontend-only checkout demonstration.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const cartContent = document.getElementById("cart-content");
    const checkoutSection = document.getElementById("checkout-section");
    const checkoutForm = document.getElementById("checkout-form");
    const closeCheckout = document.getElementById("close-checkout");
    const orderSuccess = document.getElementById("order-success");

    if (!cartContent) return;

    function getCartDetails() {
        const cart = getCart();

        return cart
            .map(item => {
                const product = getProductById(item.id);
                if (!product) return null;

                return {
                    ...item,
                    product,
                    itemTotal: product.price * item.quantity,
                    itemOriginalTotal: product.originalPrice * item.quantity
                };
            })
            .filter(Boolean);
    }

    function calculateTotals(items) {
        const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);
        const originalTotal = items.reduce((sum, item) => sum + item.itemOriginalTotal, 0);
        const discount = originalTotal - subtotal;
        const delivery = subtotal === 0 ? 0 : subtotal >= 2000 ? 0 : 99;
        const grandTotal = subtotal + delivery;

        return {
            subtotal,
            originalTotal,
            discount,
            delivery,
            grandTotal
        };
    }

    function renderCart() {
        const items = getCartDetails();

        if (!items.length) {
            cartContent.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">🛒</div>
                    <h2>Your cart is empty.</h2>
                    <p>Add some products and they will appear here.</p>
                    <a href="products.html" class="btn btn-primary">Continue Shopping</a>
                </div>
            `;
            checkoutSection.classList.add("hidden");
            return;
        }

        const totals = calculateTotals(items);

        cartContent.innerHTML = `
            <div class="cart-layout">
                <section class="cart-items">
                    ${items.map(item => `
                        <article class="cart-item">
                            <a class="cart-item-image" href="product.html?id=${item.product.id}">
                                <img src="${item.product.image}" alt="${item.product.name}">
                            </a>

                            <div>
                                <a href="product.html?id=${item.product.id}">
                                    <h3>${item.product.name}</h3>
                                </a>
                                <small>${item.product.category}</small>
                                <div class="cart-item-price">${formatCurrency(item.product.price)} each</div>

                                <div class="cart-qty" aria-label="Quantity controls">
                                    <button type="button" class="cart-decrease" data-id="${item.product.id}">−</button>
                                    <span>${item.quantity}</span>
                                    <button type="button" class="cart-increase" data-id="${item.product.id}">+</button>
                                </div>
                            </div>

                            <div class="cart-item-total">
                                <strong>${formatCurrency(item.itemTotal)}</strong>
                                <button type="button" class="remove-button" data-id="${item.product.id}">
                                    Remove
                                </button>
                            </div>
                        </article>
                    `).join("")}
                </section>

                <aside class="summary-card">
                    <h2>Order Summary</h2>

                    <div class="summary-row">
                        <span>Original price</span>
                        <strong>${formatCurrency(totals.originalTotal)}</strong>
                    </div>

                    <div class="summary-row">
                        <span>Discount</span>
                        <strong class="savings">− ${formatCurrency(totals.discount)}</strong>
                    </div>

                    <div class="summary-row">
                        <span>Subtotal</span>
                        <strong>${formatCurrency(totals.subtotal)}</strong>
                    </div>

                    <div class="summary-row">
                        <span>Delivery</span>
                        <strong>${totals.delivery === 0 ? "FREE" : formatCurrency(totals.delivery)}</strong>
                    </div>

                    <div class="summary-row summary-total">
                        <span>Grand Total</span>
                        <strong>${formatCurrency(totals.grandTotal)}</strong>
                    </div>

                    <button id="proceed-buy" class="btn btn-primary btn-full" type="button">
                        Proceed to Buy
                    </button>
                </aside>
            </div>
        `;

        attachCartEvents();
    }

    function attachCartEvents() {
        document.querySelectorAll(".cart-increase").forEach(button => {
            button.addEventListener("click", () => changeQuantity(Number(button.dataset.id), 1));
        });

        document.querySelectorAll(".cart-decrease").forEach(button => {
            button.addEventListener("click", () => changeQuantity(Number(button.dataset.id), -1));
        });

        document.querySelectorAll(".remove-button").forEach(button => {
            button.addEventListener("click", () => removeFromCart(Number(button.dataset.id)));
        });

        document.getElementById("proceed-buy")?.addEventListener("click", openCheckout);
    }

    function changeQuantity(productId, change) {
        const cart = getCart();
        const item = cart.find(cartItem => cartItem.id === productId);

        if (!item) return;

        item.quantity += change;

        if (item.quantity <= 0) {
            const updatedCart = cart.filter(cartItem => cartItem.id !== productId);
            saveCart(updatedCart);
        } else {
            item.quantity = Math.min(item.quantity, 10);
            saveCart(cart);
        }

        renderCart();
    }

    function removeFromCart(productId) {
        const cart = getCart().filter(item => item.id !== productId);
        saveCart(cart);
        showToast("Product removed from cart.");
        renderCart();
    }

    function buildCheckoutSummary() {
        const items = getCartDetails();
        const totals = calculateTotals(items);
        const summaryContainer = document.getElementById("checkout-summary");

        summaryContainer.innerHTML = `
            ${items.map(item => `
                <div class="summary-row">
                    <span>${item.product.name} × ${item.quantity}</span>
                    <strong>${formatCurrency(item.itemTotal)}</strong>
                </div>
            `).join("")}

            <div class="summary-row">
                <span>Discount</span>
                <strong class="savings">− ${formatCurrency(totals.discount)}</strong>
            </div>

            <div class="summary-row">
                <span>Delivery</span>
                <strong>${totals.delivery === 0 ? "FREE" : formatCurrency(totals.delivery)}</strong>
            </div>

            <div class="summary-row summary-total">
                <span>Total</span>
                <strong>${formatCurrency(totals.grandTotal)}</strong>
            </div>
        `;
    }

    function openCheckout() {
        if (!getCartDetails().length) {
            showToast("Your cart is empty.");
            return;
        }

        buildCheckoutSummary();
        checkoutSection.classList.remove("hidden");
        checkoutSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    closeCheckout.addEventListener("click", () => {
        checkoutSection.classList.add("hidden");
    });

    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();

        if (!checkoutForm.checkValidity()) {
            checkoutForm.reportValidity();
            return;
        }

        /* Simulate order placement: clear the localStorage cart. */
        localStorage.removeItem(CART_STORAGE_KEY);
        updateCartCount();

        checkoutSection.classList.add("hidden");
        cartContent.innerHTML = "";
        orderSuccess.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    /* Open checkout automatically if product page's Buy Now added #checkout. */
    if (window.location.hash === "#checkout") {
        setTimeout(openCheckout, 150);
    }

    renderCart();
});
