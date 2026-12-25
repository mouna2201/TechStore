
/* ==========================================
   TECHSTORE - WISHLIST JAVASCRIPT
   Version améliorée
========================================== */

"use strict";

const WISHLIST_STORAGE_KEY = "techstoreWishlist";

// ==========================================
// 1. CHARGER LES FAVORIS
// ==========================================

function loadWishlist() {
    try {
        const savedWishlist = localStorage.getItem(
            WISHLIST_STORAGE_KEY
        );

        if (!savedWishlist) return [];

        const parsedWishlist = JSON.parse(savedWishlist);

        if (!Array.isArray(parsedWishlist)) return [];

        // Éliminer les doublons et les identifiants invalides.
        return [...new Set(
            parsedWishlist.filter(id =>
                typeof id === "string" ||
                (typeof id === "number" && Number.isFinite(id))
            ).map(String)
        )];

    } catch (error) {
        console.error("Error loading wishlist:", error);
        return [];
    }
}

let wishlist = loadWishlist();

// ==========================================
// 2. SAUVEGARDER LES FAVORIS
// ==========================================

function saveWishlist() {
    try {
        localStorage.setItem(
            WISHLIST_STORAGE_KEY,
            JSON.stringify(wishlist)
        );

        updateWishlistCount();
        return true;

    } catch (error) {
        console.error("Error saving wishlist:", error);
        alert("Unable to save your wishlist.");
        return false;
    }
}

// ==========================================
// 3. COMPTEUR DES FAVORIS
// ==========================================

function updateWishlistCount() {
    const counter = document.getElementById("wishlistCount");

    if (counter) {
        counter.textContent = wishlist.length;
    }
}

// ==========================================
// 4. VÉRIFIER SI UN PRODUIT EST FAVORI
// ==========================================

function isFavorite(productId) {
    return wishlist.includes(String(productId));
}

// ==========================================
// 5. RÉCUPÉRER UN PRODUIT
// ==========================================

function getWishlistProduct(productId) {
    if (!Array.isArray(products)) return null;

    return products.find(product =>
        String(product.id) === String(productId)
    ) || null;
}

// ==========================================
// 6. AJOUTER / SUPPRIMER UN FAVORI
// ==========================================

function toggleWishlist(productId) {

    const product = getWishlistProduct(productId);

    if (!product) {
        console.error("Product not found:", productId);
        alert("Product not found!");
        return false;
    }

    const previousWishlist = [...wishlist];

    if (isFavorite(productId)) {

        wishlist = wishlist.filter(
            id => id !== String(productId)
        );

    } else {

        wishlist.push(String(productId));

    }

    if (!saveWishlist()) {
        wishlist = previousWishlist;
        return false;
    }

    updateWishlistButtons();

    displayWishlist();

    return true;
}

// ==========================================
// 7. METTRE À JOUR LES BOUTONS FAVORIS
// ==========================================

function updateWishlistButtons() {
    const buttons = document.querySelectorAll("[data-wishlist-id]");

    buttons.forEach(button => {
        const productId = button.dataset.wishlistId;
        const favorite = isFavorite(productId);
        const icon = button.querySelector("i");

        if (icon) {
            icon.className = favorite
                ? "bi bi-heart-fill"
                : "bi bi-heart";
        }

        button.classList.toggle("wish-active", favorite);

        button.setAttribute(
            "aria-label",
            favorite ? "Remove from wishlist" : "Add to wishlist"
        );

        button.setAttribute("aria-pressed", String(favorite));
    });
}

// ==========================================
// 8. SUPPRIMER UN FAVORI
// ==========================================

function removeFromWishlist(productId) {

    if (!isFavorite(productId)) return;

    wishlist = wishlist.filter(
        id => id !== String(productId)
    );

    saveWishlist();

    updateWishlistButtons();

    displayWishlist();
}

// ==========================================
// 9. AFFICHER LES FAVORIS
// ==========================================

function displayWishlist() {

    const container = document.getElementById(
        "wishlistProducts"
    );

    if (!container) return;

    const favoriteProducts = wishlist
        .map(getWishlistProduct)
        .filter(Boolean);

    if (favoriteProducts.length === 0) {

        container.innerHTML = `
            <div class="wishlist-empty">
                <div class="empty-heart">♡</div>

                <h3>Your wishlist is empty</h3>

                <p>
                    Save your favorite products here
                    and find them whenever you need.
                </p>

                <a href="shop.html" class="wishlist-shop-btn">
                    Explore Products
                </a>
            </div>
        `;

        return;
    }

    container.innerHTML = favoriteProducts.map(product => {

        const safeName = escapeHTML(product.name);
        const safeCategory = escapeHTML(product.category);
        const safeImage = escapeHTML(product.image);

        return `
            <article class="wishlist-product-card">

                <div class="wishlist-image-container">

                    <img
                        src="${safeImage}"
                        alt="${safeName}"
                        loading="lazy"
                    >

                    <button
                        type="button"
                        class="wishlist-remove-btn"
                        data-remove-wishlist="${product.id}"
                        aria-label="Remove ${safeName} from wishlist"
                    >
                        ♥
                    </button>

                </div>

                <div class="wishlist-product-info">

                    <span class="wishlist-category">
                        ${safeCategory}
                    </span>

                    <h3>${safeName}</h3>

                    <p class="wishlist-price">
                        ${formatProductPrice(product.price)}
                    </p>

                    <div class="wishlist-actions">

                        <button
                            type="button"
                            class="wishlist-cart-btn"
                            data-add-cart="${product.id}"
                        >
                            Add to Cart
                        </button>

                        <a
                            href="product.html?id=${encodeURIComponent(product.id)}"
                            class="wishlist-details-btn"
                        >
                            View
                        </a>

                    </div>

                </div>

            </article>
        `;

    }).join("");

}

// ==========================================
// 10. SÉCURISER LE TEXTE HTML
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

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

// ==========================================
// 11. GESTION DES CLICS
// ==========================================

document.addEventListener("click", function(event) {

    // Ajouter ou retirer un favori.
    const wishlistButton = event.target.closest(
        "[data-wishlist-id]"
    );

    if (wishlistButton) {

        event.preventDefault();

        toggleWishlist(
            wishlistButton.dataset.wishlistId
        );

        return;
    }

    // Supprimer directement depuis la page Wishlist.
    const removeButton = event.target.closest(
        "[data-remove-wishlist]"
    );

    if (removeButton) {

        event.preventDefault();

        removeFromWishlist(
            removeButton.dataset.removeWishlist
        );

        return;
    }

    // Ajouter un produit favori au panier.
    const cartButton = event.target.closest(
        "[data-add-cart]"
    );

    if (cartButton) {

        event.preventDefault();

        const product = getWishlistProduct(
            cartButton.dataset.addCart
        );

        if (product && typeof addToCart === "function") {

            addToCart(
                product.name,
                product.price,
                1,
                product.id
            );

        } else if (!product) {

            console.error("Product not found.");

        }

    }

});

// ==========================================
// 12. INITIALISATION
// ==========================================

function initializeWishlist() {

    // Retirer les IDs qui ne correspondent plus au catalogue.
    wishlist = wishlist.filter(id =>
        getWishlistProduct(id) !== null
    );

    saveWishlist();

    updateWishlistCount();
    updateWishlistButtons();
    displayWishlist();

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeWishlist
    );

} else {

    initializeWishlist();

}

console.log("TechStore wishlist initialized.");
