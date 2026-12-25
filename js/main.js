
/* ==========================================
   TECHSTORE - MAIN JAVASCRIPT
   Version améliorée
========================================== */

"use strict";

// ==========================================
// 1. CONFIGURATION
// ==========================================

const CART_STORAGE_KEY = "techstoreCart";
const NEWSLETTER_STORAGE_KEY = "techstoreNewsletter";

// ==========================================
// 2. CHARGEMENT DU PANIER
// ==========================================

function loadCart() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        if (!savedCart) return [];

        const parsedCart = JSON.parse(savedCart);

        if (!Array.isArray(parsedCart)) return [];

        return parsedCart
            .filter(product =>
                product &&
                typeof product.name === "string" &&
                Number.isFinite(Number(product.price)) &&
                Number(product.price) >= 0
            )
            .map(product => ({
                id: product.id ?? null,
                name: product.name,
                price: Number(product.price),
                quantity: Math.max(
                    1,
                    Math.min(99, Math.floor(Number(product.quantity) || 1))
                )
            }));

    } catch (error) {
        console.error("Error loading cart:", error);
        return [];
    }
}

let cart = loadCart();

// ==========================================
// 3. SAUVEGARDE DU PANIER
// ==========================================

function saveCart() {
    try {
        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cart)
        );

        updateCartCount();
        return true;

    } catch (error) {
        console.error("Error saving cart:", error);
        alert("Unable to save your cart.");
        return false;
    }
}

// ==========================================
// 4. CALCUL DU NOMBRE DE PRODUITS
// ==========================================

function getCartTotalQuantity() {
    return cart.reduce(
        (total, product) => total + product.quantity,
        0
    );
}

// ==========================================
// 5. MISE À JOUR DU COMPTEUR
// ==========================================

function updateCartCount() {
    const counter = document.getElementById("cartCount");

    if (counter) {
        counter.textContent = getCartTotalQuantity();
    }
}

// ==========================================
// 6. AJOUT AU PANIER
// ==========================================

function addToCart(name, price, quantity = 1, productId = null) {

    if (typeof name !== "string" || !name.trim()) {
        console.error("Invalid product name.");
        return false;
    }

    price = Number(price);
    quantity = Math.floor(Number(quantity));

    if (!Number.isFinite(price) || price < 0) {
        console.error("Invalid product price.");
        return false;
    }

    if (!Number.isFinite(quantity) || quantity < 1) {
        quantity = 1;
    }

    quantity = Math.min(quantity, 99);

    const existingProduct = cart.find(product => {
        if (productId !== null && product.id !== null) {
            return String(product.id) === String(productId);
        }

        return product.name === name.trim();
    });

    if (existingProduct) {

        existingProduct.quantity = Math.min(
            99,
            existingProduct.quantity + quantity
        );

    } else {

        cart.push({
            id: productId,
            name: name.trim(),
            price: price,
            quantity: quantity
        });

    }

    if (!saveCart()) return false;

    alert(`${quantity} x ${name} added to your cart!`);

    return true;
}

// ==========================================
// 7. VIDER LE PANIER
// ==========================================

function clearCart() {
    cart = [];
    saveCart();
}

// ==========================================
// 8. NEWSLETTER
// ==========================================

function loadNewsletterEmails() {
    try {
        const emails = JSON.parse(
            localStorage.getItem(NEWSLETTER_STORAGE_KEY)
        );

        return Array.isArray(emails) ? emails : [];

    } catch (error) {
        console.error("Error loading newsletter:", error);
        return [];
    }
}

function saveNewsletterEmail(email) {

    const emails = loadNewsletterEmails();

    const normalizedEmail = email.trim().toLowerCase();

    if (emails.includes(normalizedEmail)) {
        alert("This email is already subscribed.");
        return false;
    }

    emails.push(normalizedEmail);

    try {
        localStorage.setItem(
            NEWSLETTER_STORAGE_KEY,
            JSON.stringify(emails)
        );

        alert("Thank you for subscribing!");
        return true;

    } catch (error) {
        console.error("Newsletter error:", error);
        alert("Unable to save your subscription.");
        return false;
    }
}

// ==========================================
// 9. INITIALISATION NEWSLETTER
// ==========================================

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const emailInput = document.getElementById("newsletterEmail");

        if (!emailInput) return;

        const email = emailInput.value.trim();

        if (!emailInput.checkValidity()) {
            emailInput.reportValidity();
            return;
        }

        if (saveNewsletterEmail(email)) {
            newsletterForm.reset();
        }

    });
}

// ==========================================
// 10. INITIALISATION GÉNÉRALE
// ==========================================

document.addEventListener("DOMContentLoaded", function() {
    updateCartCount();

    console.log("TechStore main.js initialized successfully.");
});
