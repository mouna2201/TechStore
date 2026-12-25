
// ============================================
// TECHSTORE - PRODUCT DETAILS
// ============================================


// 1. GET PRODUCT ID FROM URL

const urlParams = new URLSearchParams(window.location.search);

const productId = Number(urlParams.get("id"));

const selectedProduct = products.find(
    product => product.id === productId
);


// 2. PRODUCT DESCRIPTIONS AND SPECIFICATIONS

// Illustrative academic demo data.
// Verify manufacturer specifications before using them as real offers.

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


// 3. FORMAT PRICE

function formatPrice(price) {

    return Number(price).toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";

}


// 4. DISPLAY PRODUCT

function displayProduct() {

    const container = document.getElementById("productDetails");

    if (!selectedProduct) {

        container.innerHTML = `
            <div class="product-not-found">

                <i class="bi bi-exclamation-circle"></i>

                <h2>Product Not Found</h2>

                <p>The product you are looking for does not exist.</p>

                <a href="shop.html" class="btn-primary-custom">
                    Back to Shop
                </a>

            </div>
        `;

        document.getElementById("productSpecifications").innerHTML = "";

        document.getElementById("relatedProducts").innerHTML = "";

        return;

    }

    const details = productInformation[selectedProduct.id];

    document.title = selectedProduct.name + " | TechStore";

    document.getElementById("breadcrumbProduct").textContent =
        selectedProduct.name;


    // DISPLAY HTML

    container.innerHTML = `

        <div class="row g-5 align-items-center">

            <!-- PRODUCT IMAGE -->

            <div class="col-lg-6">

                <div class="product-main-image">

                    ${selectedProduct.badge ? `
                        <span class="product-tag">
                            ${selectedProduct.badge}
                        </span>
                    ` : ""}

                    <img
                        src="${selectedProduct.image}"
                        alt="${selectedProduct.name}"
                    >

                </div>

            </div>


            <!-- PRODUCT INFORMATION -->

            <div class="col-lg-6">

                <span class="product-category">
                    ${selectedProduct.category}
                </span>

                <h1 class="product-detail-title">
                    ${selectedProduct.name}
                </h1>

                <div class="product-detail-rating">

                    <span>★★★★★</span>

                    <small>Customer favorite</small>

                </div>

                <h2 class="product-detail-price">
                    ${formatPrice(selectedProduct.price)}
                </h2>

                <div class="stock-status">

                    <i class="bi bi-check-circle-fill"></i>

                    Available (demo stock status)

                </div>

                <p class="product-description">
                    ${details.description}
                </p>

                <div class="product-brand">

                    <strong>Brand:</strong>

                    ${selectedProduct.brand}

                </div>


                <!-- QUANTITY -->

                <div class="quantity-section">

                    <label for="productQuantity">
                        Quantity
                    </label>

                    <div class="quantity-control">

                        <button type="button"
                            id="decreaseQuantity"
                            aria-label="Decrease quantity">

                            <i class="bi bi-dash"></i>

                        </button>

                        <input type="number"
                            id="productQuantity"
                            value="1"
                            min="1"
                            max="99">

                        <button type="button"
                            id="increaseQuantity"
                            aria-label="Increase quantity">

                            <i class="bi bi-plus"></i>

                        </button>

                    </div>

                </div>


                <!-- ACTION BUTTONS -->

                <div class="product-detail-actions">

                    <button type="button"
                        class="detail-add-cart"
                        id="detailAddCart">

                        <i class="bi bi-bag-plus"></i>

                        Add to Cart

                    </button>

                    <button type="button"
                        class="detail-wishlist"
                        id="detailWishlist"
                        aria-label="Add to wishlist">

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


    // QUANTITY CONTROLS

    const quantityInput = document.getElementById("productQuantity");

    document.getElementById("increaseQuantity").addEventListener("click", () => {

        quantityInput.value = Math.min(
            99,
            Number(quantityInput.value || 1) + 1
        );

    });


    document.getElementById("decreaseQuantity").addEventListener("click", () => {

        quantityInput.value = Math.max(
            1,
            Number(quantityInput.value || 1) - 1
        );

    });


    quantityInput.addEventListener("change", () => {

        quantityInput.value = Math.min(
            99,
            Math.max(1, Number(quantityInput.value) || 1)
        );

    });


    // ADD TO CART

    document.getElementById("detailAddCart").addEventListener("click", () => {

        const quantity = Math.min(
            99,
            Math.max(1, Number(quantityInput.value) || 1)
        );

        addToCart(
            selectedProduct.name,
            selectedProduct.price,
            quantity
        );

    });


    // WISHLIST

    document.getElementById("detailWishlist").addEventListener(
        "click",
        toggleWishlist
    );

    updateWishlistButton();

}


// 5. WISHLIST

function toggleWishlist() {

    let wishlist = JSON.parse(
        localStorage.getItem("techstoreWishlist")
    ) || [];

    const exists = wishlist.includes(selectedProduct.id);

    if (exists) {

        wishlist = wishlist.filter(
            id => id !== selectedProduct.id
        );

    } else {

        wishlist.push(selectedProduct.id);

    }

    localStorage.setItem(
        "techstoreWishlist",
        JSON.stringify(wishlist)
    );

    updateWishlistButton();

}


// UPDATE WISHLIST BUTTON

function updateWishlistButton() {

    if (!selectedProduct) return;

    const wishlist = JSON.parse(
        localStorage.getItem("techstoreWishlist")
    ) || [];

    const button = document.getElementById("detailWishlist");

    const icon = button.querySelector("i");

    const exists = wishlist.includes(selectedProduct.id);

    if (exists) {

        icon.className = "bi bi-heart-fill";

        button.classList.add("wish-active");

    } else {

        icon.className = "bi bi-heart";

        button.classList.remove("wish-active");

    }

}


// 6. DISPLAY SPECIFICATIONS

function displaySpecifications() {

    if (!selectedProduct) return;

    const details = productInformation[selectedProduct.id];

    const container = document.getElementById("productSpecifications");

    container.innerHTML = Object.entries(details.specifications)

        .map(([key, value]) => `

            <div class="specification-row">

                <span>${key}</span>

                <strong>${value}</strong>

            </div>

        `)

        .join("");

}


// 7. RELATED PRODUCTS

function displayRelatedProducts() {

    if (!selectedProduct) return;

    const related = products

        .filter(product =>
            product.category === selectedProduct.category &&
            product.id !== selectedProduct.id
        )

        .slice(0, 3);

    const container = document.getElementById("relatedProducts");

    if (related.length === 0) {

        container.innerHTML = `
            <p>No related products available.</p>
        `;

        return;

    }

    container.innerHTML = related.map(product => `

        <div class="col-12 col-sm-6 col-lg-4">

            <div class="product-card">

                <a href="product.html?id=${product.id}"
                    class="related-product-image">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                    >

                </a>

                <div class="product-info">

                    <small>${product.category.toUpperCase()}</small>

                    <h5>

                        <a href="product.html?id=${product.id}"
                            class="product-title-link">

                            ${product.name}

                        </a>

                    </h5>

                    <div class="product-bottom">

                        <strong>
                            ${formatPrice(product.price)}
                        </strong>

                        <a href="product.html?id=${product.id}"
                            class="add-btn related-view-btn"
                            aria-label="View product">

                            <i class="bi bi-arrow-right"></i>

                        </a>

                    </div>

                </div>

            </div>

        </div>

    `).join("");

}


// 8. INITIALIZE PAGE

if (selectedProduct) {

    displayProduct();

    displaySpecifications();

    displayRelatedProducts();

} else {

    displayProduct();

}
