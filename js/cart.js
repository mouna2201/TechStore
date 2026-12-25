
/* ============================================
   TECHSTORE - SHOPPING CART
   Version corrigée et améliorée
============================================ */

"use strict";

// ============================================
// 1. RÉCUPÉRER LES ÉLÉMENTS HTML
// ============================================

const cartItemsContainer = document.getElementById("cartItems");
const subtotalElement = document.getElementById("cartSubtotal");
const shippingElement = document.getElementById("cartShipping");
const totalElement = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCartBtn");
const checkoutButton = document.getElementById("checkoutBtn");


// ============================================
// 2. SÉCURISER LE HTML
// ============================================

function escapeCartHTML(value) {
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


// ============================================
// 3. FORMATER LES PRIX
// ============================================

function formatPrice(price) {
    const amount = Number(price);

    if (!Number.isFinite(amount)) {
        return "0.000 DT";
    }

    return amount.toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";
}


// ============================================
// 4. RECHERCHER LES INFORMATIONS DU PRODUIT
// ============================================

function getCartProductInfo(cartProduct) {

    if (!Array.isArray(products)) {
        return null;
    }

    // Recherche prioritaire par ID.
    if (cartProduct.id !== undefined && cartProduct.id !== null) {

        const productById = products.find(item =>
            String(item.id) === String(cartProduct.id)
        );

        if (productById) {
            return productById;
        }
    }

    // Compatibilité avec les anciens produits sans ID.
    const productByName = products.find(item =>
        String(item.name).toLowerCase() ===
        String(cartProduct.name).toLowerCase()
    );

    return productByName || null;
}


// ============================================
// 5. METTRE À JOUR LE RÉSUMÉ DU PANIER
// ============================================

function updateCartSummary() {

    const subtotal = cart.reduce((total, product) => {

        const price = Number(product.price) || 0;
        const quantity = Number(product.quantity) || 0;

        return total + (price * quantity);

    }, 0);

    // Livraison gratuite à partir de 500 DT.
    const shipping = subtotal === 0 || subtotal >= 500
        ? 0
        : 8;

    const total = subtotal + shipping;

    if (subtotalElement) {
        subtotalElement.textContent = formatPrice(subtotal);
    }

    if (shippingElement) {
        shippingElement.textContent = formatPrice(shipping);
    }

    if (totalElement) {
        totalElement.textContent = formatPrice(total);
    }

    // Actualiser le compteur de la navbar.
    if (typeof updateCartCount === "function") {
        updateCartCount();
    }
}


// ============================================
// 6. AFFICHER LES PRODUITS DU PANIER
// ============================================

function displayCart() {

    if (!cartItemsContainer) {
        console.error("Cart container not found.");
        return;
    }

    cartItemsContainer.innerHTML = "";

    // Vérifier si le panier est vide.
    if (!Array.isArray(cart) || cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>

                <p>You haven't added any products yet.</p>

                <a href="shop.html" class="checkout-btn">
                    Start Shopping
                </a>
            </div>
        `;

        updateCartSummary();

        if (checkoutButton) {
            checkoutButton.classList.add("disabled");
            checkoutButton.setAttribute("aria-disabled", "true");
            checkoutButton.style.pointerEvents = "none";
        }

        if (clearCartButton) {
            clearCartButton.style.display = "none";
        }

        return;
    }

    // Réactiver Checkout.
    if (checkoutButton) {
        checkoutButton.classList.remove("disabled");
        checkoutButton.removeAttribute("aria-disabled");
        checkoutButton.style.pointerEvents = "auto";
    }

    // Afficher Clear Cart.
    if (clearCartButton) {
        clearCartButton.style.display = "inline-block";
    }

    // Créer les lignes du panier.
    const fragment = document.createDocumentFragment();

    cart.forEach((product, index) => {

        // Récupérer les informations du catalogue.
        const productInfo = getCartProductInfo(product);

        // Récupérer l'image.
        const productImage = productInfo && productInfo.image
            ? productInfo.image
            : "images/products/default-product.png";

        // Sécuriser les données.
        const safeName = escapeCartHTML(product.name);
        const safeImage = escapeCartHTML(productImage);

        const price = Number(product.price) || 0;
        const quantity = Math.max(1, Number(product.quantity) || 1);

        const lineTotal = price * quantity;

        const item = document.createElement("div");

        item.className = "cart-item";

        item.innerHTML = `
            <img
                src="${safeImage}"
                alt="${safeName}"
                class="cart-product-image"
                loading="lazy"
                onerror="this.onerror=null; this.src='images/products/default-product.png';"
            >

            <div class="cart-product-info">

                <h3>${safeName}</h3>

                <p>${formatPrice(price)} / unit</p>

                <strong>${formatPrice(lineTotal)}</strong>

            </div>

            <div class="cart-quantity">

                <button
                    class="quantity-btn"
                    type="button"
                    data-action="decrease"
                    data-index="${index}"
                    aria-label="Decrease quantity"
                >
                    −
                </button>

                <span>${quantity}</span>

                <button
                    class="quantity-btn"
                    type="button"
                    data-action="increase"
                    data-index="${index}"
                    aria-label="Increase quantity"
                >
                    +
                </button>

            </div>

            <button
                class="remove-btn"
                type="button"
                data-action="remove"
                data-index="${index}"
            >
                Remove
            </button>
        `;

        fragment.appendChild(item);

    });

    cartItemsContainer.appendChild(fragment);

    // Actualiser les prix.
    updateCartSummary();
}


// ============================================
// 7. GÉRER LES BOUTONS DU PANIER
// ============================================

if (cartItemsContainer) {

    cartItemsContainer.addEventListener("click", function(event) {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const index = Number(button.dataset.index);

        if (!Number.isInteger(index) || !cart[index]) {
            return;
        }

        // AUGMENTER LA QUANTITÉ.
        if (action === "increase") {

            if (cart[index].quantity < 99) {
                cart[index].quantity++;
            }

        }

        // DIMINUER LA QUANTITÉ.
        else if (action === "decrease") {

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
            }

        }

        // SUPPRIMER UN PRODUIT.
        else if (action === "remove") {

            cart.splice(index, 1);

        }

        // Sauvegarder.
        if (typeof saveCart === "function") {
            saveCart();
        }

        // Actualiser l'affichage.
        displayCart();

    });

}


// ============================================
// 8. VIDER COMPLÈTEMENT LE PANIER
// ============================================

if (clearCartButton) {

    clearCartButton.addEventListener("click", function() {

        const confirmation = confirm(
            "Are you sure you want to clear your cart?"
        );

        if (confirmation) {

            cart = [];

            if (typeof saveCart === "function") {
                saveCart();
            }

            displayCart();

        }

    });

}


// ============================================
// 9. INITIALISER LA PAGE
// ============================================

function initializeCart() {

    if (typeof cart === "undefined") {
        console.error("Cart data is unavailable. Check main.js.");
        return;
    }

    displayCart();

    console.log("TechStore cart initialized successfully.");
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeCart);
} else {
    initializeCart();
}
