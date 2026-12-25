
/* ==========================================
   TECHSTORE - PRODUCT FILTER SYSTEM
========================================== */

"use strict";

// 1. RÉCUPÉRATION DES ÉLÉMENTS HTML

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const sortProducts = document.getElementById("sortProducts");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");
const resetFiltersButton = document.getElementById("resetFilters");

// 2. SÉCURISER LE HTML

function escapeProductHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// 3. FORMATER LES PRIX

function formatShopPrice(price) {
    const amount = Number(price);

    if (!Number.isFinite(amount)) {
        return "Price unavailable";
    }

    return amount.toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";
}

// 4. AFFICHER LES PRODUITS

function displayProducts(items) {
    if (!productList) return;

    productList.innerHTML = "";

    if (productCount) {
        productCount.textContent =
            `Showing ${items.length} product${items.length !== 1 ? "s" : ""}`;
    }

    if (noProducts) {
        noProducts.hidden = items.length !== 0;
    }

    const fragment = document.createDocumentFragment();

    items.forEach(product => {
        const card = document.createElement("div");

        card.className = "col-12 col-sm-6 col-xl-4";

        const safeName = escapeProductHTML(product.name);
        const safeCategory = escapeProductHTML(product.category);
        const safeImage = escapeProductHTML(product.image);
        const safeBadge = escapeProductHTML(product.badge);

        const favorite =
            typeof isFavorite === "function" &&
            isFavorite(product.id);

        card.innerHTML = `
            <div class="product-card">

                <div class="product-image">

                    ${product.badge ? `
                        <span class="product-tag">
                            ${safeBadge}
                        </span>
                    ` : ""}

                    <a href="product.html?id=${encodeURIComponent(product.id)}">
                        <img
                            src="${safeImage}"
                            alt="${safeName}"
                            loading="lazy"
                        >
                    </a>

                    <button
                        class="favorite-btn ${favorite ? "wish-active" : ""}"
                        type="button"
                        data-wishlist-id="${product.id}"
                        aria-label="${favorite ? "Remove from wishlist" : "Add to wishlist"}"
                        aria-pressed="${favorite}"
                    >
                        <i class="bi ${favorite ? "bi-heart-fill" : "bi-heart"}"></i>
                    </button>

                </div>

                <div class="product-info">

                    <small>${safeCategory.toUpperCase()}</small>

                    <h5>
                        <a
                            href="product.html?id=${encodeURIComponent(product.id)}"
                            class="product-title-link"
                        >
                            ${safeName}
                        </a>
                    </h5>

                    <div class="rating">
                        ★★★★★
                        <span>Customer favorite</span>
                    </div>

                    <div class="product-bottom">

                        <strong>
                            ${formatShopPrice(product.price)}
                        </strong>

                        <button
                            class="add-btn"
                            type="button"
                            data-product-id="${product.id}"
                            aria-label="Add ${safeName} to cart"
                        >
                            <i class="bi bi-plus-lg"></i>
                        </button>

                    </div>

                </div>

            </div>
        `;

        fragment.appendChild(card);
    });

    productList.appendChild(fragment);

    // Synchroniser les cœurs avec la wishlist.
    if (typeof updateWishlistButtons === "function") {
        updateWishlistButtons();
    }
}

// 5. RECHERCHE, FILTRAGE ET TRI

function filterAndSortProducts() {
    if (!Array.isArray(products)) return;
    if (!searchInput || !priceFilter || !sortProducts) return;

    const search = searchInput.value.toLowerCase().trim();

    const categoryInput = document.querySelector(
        'input[name="category"]:checked'
    );

    const selectedCategory = categoryInput
        ? categoryInput.value
        : "all";

    const maxPrice = Number(priceFilter.value);

    let filtered = products.filter(product => {
        const productName = String(product.name || "").toLowerCase();
        const productBrand = String(product.brand || "").toLowerCase();
        const productCategory = String(product.category || "");

        const matchesSearch =
            productName.includes(search) ||
            productBrand.includes(search) ||
            productCategory.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        const matchesPrice = Number(product.price) <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrice;
    });

    const sort = sortProducts.value;

    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    displayProducts(filtered);
}

// 6. GESTION DES CLICS : PANIER UNIQUEMENT

function handleShopClick(event) {
    const cartButton = event.target.closest(".add-btn");

    if (!cartButton) return;

    const productId = cartButton.dataset.productId;

    const product = products.find(item =>
        String(item.id) === String(productId)
    );

    if (product && typeof addToCart === "function") {
        addToCart(
            product.name,
            product.price,
            1,
            product.id
        );
    }
}

// 7. INITIALISATION DE LA BOUTIQUE

function initializeShop() {
    if (
        !productList ||
        !searchInput ||
        !priceFilter ||
        !sortProducts ||
        !productCount ||
        !noProducts ||
        !Array.isArray(products)
    ) {
        console.warn("TechStore: Shop elements or products unavailable.");
        return;
    }

    // Recherche.
    searchInput.addEventListener("input", filterAndSortProducts);

    // Prix.
    priceFilter.addEventListener("input", function() {
        if (priceValue) {
            priceValue.textContent =
                Number(priceFilter.value).toLocaleString("en-US") + " DT";
        }

        filterAndSortProducts();
    });

    // Tri.
    sortProducts.addEventListener("change", filterAndSortProducts);

    // Catégories.
    document.querySelectorAll('input[name="category"]').forEach(input => {
        input.addEventListener("change", filterAndSortProducts);
    });

    // Reset.
    if (resetFiltersButton) {
        resetFiltersButton.addEventListener("click", function() {
            searchInput.value = "";

            const allCategory = document.querySelector(
                'input[name="category"][value="all"]'
            );

            if (allCategory) {
                allCategory.checked = true;
            }

            priceFilter.value = priceFilter.max || 5000;

            if (priceValue) {
                priceValue.textContent =
                    Number(priceFilter.value).toLocaleString("en-US") + " DT";
            }

            sortProducts.value = "default";

            filterAndSortProducts();
        });
    }

    // Un seul gestionnaire pour le panier.
    // wishlist.js gère séparément les favoris.
    productList.addEventListener("click", handleShopClick);

    if (priceValue) {
        priceValue.textContent =
            Number(priceFilter.value).toLocaleString("en-US") + " DT";
    }

    filterAndSortProducts();

    console.log("TechStore shop initialized successfully.");
}

// 8. LANCEMENT

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeShop);
} else {
    initializeShop();
}
