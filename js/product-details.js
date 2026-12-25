
/* ==========================================
   TECHSTORE - PRODUCT DETAILS
   Improved Version
========================================== */

"use strict";

// ==========================================
// 1. GET PRODUCT FROM URL
// ==========================================

const productUrlParams = new URLSearchParams(window.location.search);

const productId = productUrlParams.get("id");

const selectedProduct = Array.isArray(products)
    ? products.find(product =>
        String(product.id) === String(productId)
    )
    : null;


// ==========================================
// 2. PRODUCT DESCRIPTIONS AND SPECIFICATIONS
// ==========================================

const productInformation = {

    1: {
        description: "Discover premium performance and elegant design with this advanced smartphone. Perfect for photography, entertainment and everyday productivity.",
        specifications: {
            "Brand": "Apple",
            "Category": "Smartphone",
            "Display": "OLED display",
            "Connectivity": "5G, Wi-Fi, Bluetooth",
            "Storage": "256 GB (demo configuration)",
            "Color": "Titanium"
        }
    },

    2: {
        description: "Experience a powerful smartphone with a modern design, an impressive display and advanced connectivity.",
        specifications: {
            "Brand": "Samsung",
            "Category": "Smartphone",
            "Display": "Dynamic AMOLED (demo)",
            "Connectivity": "5G, Wi-Fi, Bluetooth",
            "Storage": "256 GB (demo configuration)",
            "Color": "Graphite"
        }
    },

    3: {
        description: "A premium laptop designed for demanding productivity, creative work and professional performance.",
        specifications: {
            "Brand": "Apple",
            "Category": "Laptop",
            "Display": "Retina display (demo)",
            "Processor": "Apple Silicon (demo)",
            "Memory": "16 GB (demo configuration)",
            "Storage": "512 GB SSD (demo configuration)"
        }
    },

    4: {
        description: "A powerful and elegant laptop designed for professional users who need performance and portability.",
        specifications: {
            "Brand": "Dell",
            "Category": "Laptop",
            "Display": "15-inch display (demo)",
            "Processor": "Intel Core (demo)",
            "Memory": "16 GB (demo configuration)",
            "Storage": "512 GB SSD (demo configuration)"
        }
    },

    5: {
        description: "Enjoy an immersive listening experience with comfortable wireless headphones for music and entertainment.",
        specifications: {
            "Brand": "Sony",
            "Category": "Audio",
            "Connectivity": "Bluetooth",
            "Design": "Over-ear",
            "Color": "Black",
            "Usage": "Music and entertainment"
        }
    },

    6: {
        description: "A stylish smartwatch combining everyday convenience with a modern wearable design.",
        specifications: {
            "Brand": "Apple",
            "Category": "Wearable",
            "Connectivity": "Bluetooth",
            "Display": "Digital display",
            "Design": "Smartwatch",
            "Color": "Silver"
        }
    },

    7: {
        description: "Take your gaming experience to the next level with an immersive gaming headset.",
        specifications: {
            "Brand": "Logitech",
            "Category": "Gaming",
            "Connectivity": "Model dependent",
            "Audio": "Stereo audio",
            "Design": "Over-ear",
            "Color": "Black"
        }
    },

    8: {
        description: "Enjoy responsive controls and comfortable gameplay with this gaming controller.",
        specifications: {
            "Brand": "Sony",
            "Category": "Gaming",
            "Connectivity": "Model dependent",
            "Controls": "Analog sticks and buttons",
            "Design": "Ergonomic",
            "Usage": "Gaming"
        }
    },

    9: {
        description: "Enjoy your favorite music with compact wireless earbuds designed for everyday convenience.",
        specifications: {
            "Brand": "Samsung",
            "Category": "Audio",
            "Connectivity": "Bluetooth",
            "Design": "In-ear",
            "Color": "White",
            "Usage": "Music and calls"
        }
    },

    10: {
        description: "Experience powerful gaming performance with a laptop designed for demanding games and multitasking.",
        specifications: {
            "Brand": "ASUS",
            "Category": "Gaming Laptop",
            "Display": "Gaming display (demo)",
            "Processor": "Performance processor (demo)",
            "Memory": "16 GB (demo configuration)",
            "Storage": "512 GB SSD (demo configuration)"
        }
    },

    11: {
        description: "Bring smart technology into your home with a connected speaker designed for everyday entertainment.",
        specifications: {
            "Brand": "Amazon",
            "Category": "Smart Home",
            "Connectivity": "Wi-Fi and Bluetooth (model dependent)",
            "Design": "Smart speaker",
            "Usage": "Home entertainment",
            "Color": "Black"
        }
    },

    12: {
        description: "Customize your gaming setup with a mechanical keyboard designed for comfortable typing and gaming.",
        specifications: {
            "Brand": "Logitech",
            "Category": "Gaming",
            "Connectivity": "Model dependent",
            "Keyboard Type": "Mechanical",
            "Usage": "Gaming and productivity",
            "Color": "Black"
        }
    }

};


// ==========================================
// 3. HELPER FUNCTIONS
// ==========================================

function escapeDetailHTML(value) {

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


function formatProductDetailPrice(price) {

    return Number(price).toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";

}


// ==========================================
// 4. DISPLAY PRODUCT NOT FOUND
// ==========================================

function displayProductNotFound() {

    const container = document.getElementById("productDetails");

    if (!container) return;

    container.innerHTML = `

        <div class="product-not-found">

            <i class="bi bi-exclamation-circle"></i>

            <h2>Product Not Found</h2>

            <p>
                The product you are looking for does not exist.
            </p>

            <a href="shop.html" class="btn-primary-custom">
                Back to Shop
            </a>

        </div>

    `;

    const specifications = document.getElementById(
        "productSpecifications"
    );

    const related = document.getElementById("relatedProducts");

    if (specifications) specifications.innerHTML = "";

    if (related) related.innerHTML = "";

    const breadcrumb = document.getElementById("breadcrumbProduct");

    if (breadcrumb) breadcrumb.textContent = "Product Not Found";

    document.title = "Product Not Found | TechStore";

}


// ==========================================
// 5. DISPLAY PRODUCT DETAILS
// ==========================================

function displayProduct() {

    const container = document.getElementById("productDetails");

    if (!container) return;

    if (!selectedProduct) {

        displayProductNotFound();

        return;

    }

    const details = productInformation[selectedProduct.id];

    if (!details) {

        displayProductNotFound();

        return;

    }

    const name = escapeDetailHTML(selectedProduct.name);
    const category = escapeDetailHTML(selectedProduct.category);
    const brand = escapeDetailHTML(selectedProduct.brand);
    const image = escapeDetailHTML(selectedProduct.image);
    const badge = escapeDetailHTML(selectedProduct.badge);

    document.title = `${name} | TechStore`;

    const breadcrumb = document.getElementById("breadcrumbProduct");

    if (breadcrumb) {
        breadcrumb.textContent = selectedProduct.name;
    }

    container.innerHTML = `

        <div class="row g-5 align-items-center">

            <!-- PRODUCT IMAGE -->

            <div class="col-lg-6">

                <div class="product-main-image">

                    ${selectedProduct.badge ? `
                        <span class="product-tag">
                            ${badge}
                        </span>
                    ` : ""}

                    <img
                        src="${image}"
                        alt="${name}"
                        loading="eager"
                    >

                </div>

            </div>


            <!-- PRODUCT INFORMATION -->

            <div class="col-lg-6">

                <span class="product-category">
                    ${category}
                </span>

                <h1 class="product-detail-title">
                    ${name}
                </h1>

                <div class="product-detail-rating">

                    <span>★★★★★</span>

                    <small>Customer favorite</small>

                </div>

                <h2 class="product-detail-price">
                    ${formatProductDetailPrice(selectedProduct.price)}
                </h2>

                <div class="stock-status">

                    <i class="bi bi-check-circle-fill"></i>

                    Available (demo stock status)

                </div>

                <p class="product-description">
                    ${escapeDetailHTML(details.description)}
                </p>

                <div class="product-brand">

                    <strong>Brand:</strong>

                    ${brand}

                </div>


                <!-- QUANTITY -->

                <div class="quantity-section">

                    <label for="productQuantity">
                        Quantity
                    </label>

                    <div class="quantity-control">

                        <button
                            type="button"
                            id="decreaseQuantity"
                            aria-label="Decrease quantity"
                        >
                            <i class="bi bi-dash"></i>
                        </button>

                        <input
                            type="number"
                            id="productQuantity"
                            value="1"
                            min="1"
                            max="99"
                            step="1"
                        >

                        <button
                            type="button"
                            id="increaseQuantity"
                            aria-label="Increase quantity"
                        >
                            <i class="bi bi-plus"></i>
                        </button>

                    </div>

                </div>


                <!-- ACTION BUTTONS -->

                <div class="product-detail-actions">

                    <button
                        type="button"
                        class="detail-add-cart"
                        id="detailAddCart"
                    >

                        <i class="bi bi-bag-plus"></i>

                        Add to Cart

                    </button>

                    <button
                        type="button"
                        class="detail-wishlist"
                        id="detailWishlist"
                        aria-label="Add to wishlist"
                        aria-pressed="false"
                    >

                        <i class="bi bi-heart"></i>

                    </button>

                </div>


                <!-- BENEFITS -->

                <div class="product-benefits">

                    <div>
                        <i class="bi bi-truck"></i>
                        <span>Delivery information</span>
                    </div>

                    <div>
                        <i class="bi bi-shield-check"></i>
                        <span>Product information</span>
                    </div>

                    <div>
                        <i class="bi bi-headset"></i>
                        <span>Customer support</span>
                    </div>

                </div>

            </div>

        </div>

    `;

    initializeQuantityControls();

    initializeProductActions();

    updateProductWishlistButton();

}


// ==========================================
// 6. QUANTITY CONTROLS
// ==========================================

function initializeQuantityControls() {

    const quantityInput = document.getElementById("productQuantity");

    const increaseButton = document.getElementById("increaseQuantity");

    const decreaseButton = document.getElementById("decreaseQuantity");

    if (!quantityInput || !increaseButton || !decreaseButton) return;

    function normalizeQuantity() {

        const value = Math.floor(Number(quantityInput.value));

        quantityInput.value = Math.min(
            99,
            Math.max(1, Number.isFinite(value) ? value : 1)
        );

    }

    increaseButton.addEventListener("click", function() {

        normalizeQuantity();

        quantityInput.value = Math.min(
            99,
            Number(quantityInput.value) + 1
        );

    });

    decreaseButton.addEventListener("click", function() {

        normalizeQuantity();

        quantityInput.value = Math.max(
            1,
            Number(quantityInput.value) - 1
        );

    });

    quantityInput.addEventListener("change", normalizeQuantity);

    quantityInput.addEventListener("blur", normalizeQuantity);

}


// ==========================================
// 7. PRODUCT ACTIONS
// ==========================================

function initializeProductActions() {

    const addCartButton = document.getElementById("detailAddCart");

    const wishlistButton = document.getElementById("detailWishlist");

    const quantityInput = document.getElementById("productQuantity");

    if (addCartButton) {

        addCartButton.addEventListener("click", function() {

            if (!selectedProduct || typeof addToCart !== "function") {

                console.error("Cart module is unavailable.");

                return;

            }

            const quantity = Math.min(
                99,
                Math.max(
                    1,
                    Math.floor(Number(quantityInput.value) || 1)
                )
            );

            addToCart(
                selectedProduct.name,
                selectedProduct.price,
                quantity,
                selectedProduct.id
            );

        });

    }

    if (wishlistButton) {

        wishlistButton.addEventListener("click", function() {

            if (!selectedProduct) return;

            // Use the centralized wishlist module.
            if (typeof toggleWishlist !== "function") {

                console.error("Wishlist module is unavailable.");

                return;

            }

            toggleWishlist(selectedProduct.id);

            updateProductWishlistButton();

        });

    }

}


// ==========================================
// 8. UPDATE PRODUCT WISHLIST BUTTON
// ==========================================

function updateProductWishlistButton() {

    if (!selectedProduct) return;

    const button = document.getElementById("detailWishlist");

    if (!button) return;

    const icon = button.querySelector("i");

    const favorite =
        typeof isFavorite === "function" &&
        isFavorite(selectedProduct.id);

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

    button.setAttribute(
        "aria-pressed",
        String(favorite)
    );

}


// ==========================================
// 9. DISPLAY SPECIFICATIONS
// ==========================================

function displaySpecifications() {

    if (!selectedProduct) return;

    const container = document.getElementById(
        "productSpecifications"
    );

    if (!container) return;

    const details = productInformation[selectedProduct.id];

    if (!details) {

        container.innerHTML = "<p>Specifications unavailable.</p>";

        return;

    }

    container.innerHTML = Object.entries(details.specifications)

        .map(([key, value]) => `

            <div class="specification-row">

                <span>${escapeDetailHTML(key)}</span>

                <strong>${escapeDetailHTML(value)}</strong>

            </div>

        `)

        .join("");

}


// ==========================================
// 10. RELATED PRODUCTS
// ==========================================

function displayRelatedProducts() {

    if (!selectedProduct) return;

    const container = document.getElementById("relatedProducts");

    if (!container) return;

    const related = products

        .filter(product =>
            product.category === selectedProduct.category &&
            product.id !== selectedProduct.id
        )

        .slice(0, 3);

    if (related.length === 0) {

        container.innerHTML = `
            <p>No related products available.</p>
        `;

        return;

    }

    container.innerHTML = related.map(product => {

        const name = escapeDetailHTML(product.name);
        const category = escapeDetailHTML(product.category);
        const image = escapeDetailHTML(product.image);

        return `

            <div class="col-12 col-sm-6 col-lg-4">

                <div class="product-card">

                    <a
                        href="product.html?id=${encodeURIComponent(product.id)}"
                        class="related-product-image"
                    >

                        <img
                            src="${image}"
                            alt="${name}"
                            loading="lazy"
                        >

                    </a>

                    <div class="product-info">

                        <small>${category.toUpperCase()}</small>

                        <h5>

                            <a
                                href="product.html?id=${encodeURIComponent(product.id)}"
                                class="product-title-link"
                            >
                                ${name}
                            </a>

                        </h5>

                        <div class="product-bottom">

                            <strong>
                                ${formatProductDetailPrice(product.price)}
                            </strong>

                            <a
                                href="product.html?id=${encodeURIComponent(product.id)}"
                                class="add-btn related-view-btn"
                                aria-label="View ${name}"
                            >

                                <i class="bi bi-arrow-right"></i>

                            </a>

                        </div>

                    </div>

                </div>

            </div>

        `;

    }).join("");

}


// ==========================================
// 11. INITIALIZE PRODUCT PAGE
// ==========================================

function initializeProductDetails() {

    if (!selectedProduct) {

        displayProductNotFound();

        return;

    }

    displayProduct();

    displaySpecifications();

    displayRelatedProducts();

    console.log("TechStore product details initialized.");

}

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeProductDetails
    );

} else {

    initializeProductDetails();

}
