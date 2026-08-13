/* =========================================================
   ShopZone Products Page
   Search + category filter + price filter + sorting.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("products-grid");
    if (!grid) return;

    const searchInput = document.getElementById("shop-search");
    const searchButton = document.getElementById("shop-search-btn");
    const sortSelect = document.getElementById("sort-select");
    const priceFilter = document.getElementById("price-filter");
    const priceValue = document.getElementById("price-value");
    const resultCount = document.getElementById("result-count");
    const activeFilterLabel = document.getElementById("active-filter-label");
    const emptyState = document.getElementById("products-empty");
    const clearFilters = document.getElementById("clear-filters");
    const emptyReset = document.getElementById("empty-reset");

    const params = new URLSearchParams(window.location.search);

    /* Read search/category/sort values from the URL when available. */
    searchInput.value = params.get("search") || "";

    const urlCategory = params.get("category");
    if (urlCategory) {
        const categoryRadio = document.querySelector(
            `input[name="category"][value="${CSS.escape(urlCategory)}"]`
        );

        if (categoryRadio) {
            categoryRadio.checked = true;
        }
    }

    const urlSort = params.get("sort");
    if (urlSort && [...sortSelect.options].some(option => option.value === urlSort)) {
        sortSelect.value = urlSort;
    }

    const state = {
        search: searchInput.value.trim().toLowerCase(),
        category: getSelectedCategory(),
        maxPrice: Number(priceFilter.value),
        sort: sortSelect.value
    };

    function getSelectedCategory() {
        return document.querySelector('input[name="category"]:checked')?.value || "All";
    }

    function updatePriceLabel() {
        const value = Number(priceFilter.value);
        priceValue.textContent = value >= 100000
            ? "₹1,00,000+"
            : formatCurrency(value);
    }

    function getFilteredProducts() {
        let result = PRODUCTS.filter(product => {
            const matchesSearch =
                !state.search ||
                `${product.name} ${product.category} ${product.description}`
                    .toLowerCase()
                    .includes(state.search);

            const matchesCategory =
                state.category === "All" ||
                product.category === state.category;

            const matchesPrice = product.price <= state.maxPrice;

            return matchesSearch && matchesCategory && matchesPrice;
        });

        switch (state.sort) {
            case "price-asc":
                result.sort((a, b) => a.price - b.price);
                break;
            case "price-desc":
                result.sort((a, b) => b.price - a.price);
                break;
            case "rating":
                result.sort((a, b) => b.rating - a.rating);
                break;
            case "popularity":
                result.sort((a, b) => b.popularity - a.popularity);
                break;
            case "discount":
                result.sort((a, b) => b.discount - a.discount);
                break;
            default:
                result.sort((a, b) => b.popularity - a.popularity);
        }

        return result;
    }

    function renderProducts() {
        const result = getFilteredProducts();

        resultCount.textContent = `${result.length} product${result.length === 1 ? "" : "s"}`;

        let label = "Showing all products";
        if (state.search) label = `Search: "${state.search}"`;
        if (state.category !== "All") label += `${state.search ? " • " : ""}Category: ${state.category}`;
        if (state.maxPrice < 100000) label += ` • Up to ${formatCurrency(state.maxPrice)}`;

        activeFilterLabel.textContent = label;

        if (!result.length) {
            grid.innerHTML = "";
            emptyState.classList.remove("hidden");
            return;
        }

        emptyState.classList.add("hidden");
        grid.innerHTML = result.map(createProductCard).join("");
        attachAddToCartEvents(grid);
    }

    function syncStateAndRender() {
        state.search = searchInput.value.trim().toLowerCase();
        state.category = getSelectedCategory();
        state.maxPrice = Number(priceFilter.value);
        state.sort = sortSelect.value;
        updatePriceLabel();
        renderProducts();
    }

    searchButton.addEventListener("click", syncStateAndRender);
    searchInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            syncStateAndRender();
        }
    });

    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener("change", syncStateAndRender);
    });

    priceFilter.addEventListener("input", syncStateAndRender);
    sortSelect.addEventListener("change", syncStateAndRender);

    function resetFilters() {
        searchInput.value = "";
        document.querySelector('input[name="category"][value="All"]').checked = true;
        priceFilter.value = 100000;
        sortSelect.value = "default";
        syncStateAndRender();
    }

    clearFilters.addEventListener("click", resetFilters);
    emptyReset.addEventListener("click", resetFilters);

    updatePriceLabel();
    renderProducts();
});
