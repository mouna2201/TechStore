
// ============================================
// TECHSTORE - PRODUCT FILTER SYSTEM
// ============================================

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const sortProducts = document.getElementById("sortProducts");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");


// 1. DISPLAY PRODUCTS

function displayProducts(items) {

    productList.innerHTML = "";

    productCount.textContent = `Showing ${items.length} products`;

    noProducts.hidden = items.length !== 0;

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "col-12 col-sm-6 col-xl-4";

        card.innerHTML = `

            <div class="product-card">

                <div class="product-image">

                    ${product.badge ? `
                        <span class="product-tag">
                            ${product.badge}
                        </span>
                    ` : ""}

                    <a href="product.html?id=${product.id}">
                        <img src="${product.image}"
                            alt="${product.name}">
                    </a>

                    <button class="favorite-btn"
                        type="button"
                        aria-label="Add to favorites"
                        data-product-id="${product.id}">

                        <i class="bi bi-heart"></i>

                    </button>

                </div>


                <div class="product-info">

                    <small>${product.category.toUpperCase()}</small>

                    <h5>
                        <a href="product.html?id=${product.id}"
                            class="product-title-link">
                            ${product.name}
                        </a>
                    </h5>

                    <div class="rating">
                        ★★★★★
                        <span>Customer favorite</span>
                    </div>

                    <div class="product-bottom">

                        <strong>
                            ${product.price.toLocaleString("en-US", {
                                minimumFractionDigits: 3,
                                maximumFractionDigits: 3
                            })} DT
                        </strong>

                        <button class="add-btn"
                            type="button"
                            aria-label="Add to cart"
                            data-product-id="${product.id}">

                            <i class="bi bi-plus-lg"></i>

                        </button>

                    </div>

                </div>

            </div>

        `;

        productList.appendChild(card);

    });


    // ADD TO CART EVENTS

    productList.querySelectorAll(".add-btn").forEach(button => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.productId);

            const product = products.find(p => p.id === id);

            if (product) {
                addToCart(product.name, product.price);
            }

        });

    });


    // WISHLIST EVENTS

    productList.querySelectorAll(".favorite-btn").forEach(button => {

        const id = Number(button.dataset.productId);

        updateFavoriteButton(button, id);

        button.addEventListener("click", () => {

            toggleProductWishlist(id);

            updateFavoriteButton(button, id);

        });

    });

}


// 2. WISHLIST FUNCTIONS

function toggleProductWishlist(id) {

    let wishlist = JSON.parse(
        localStorage.getItem("techstoreWishlist")
    ) || [];

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

    } else {

        wishlist.push(id);

    }

    localStorage.setItem(
        "techstoreWishlist",
        JSON.stringify(wishlist)
    );

}


function updateFavoriteButton(button, id) {

    const wishlist = JSON.parse(
        localStorage.getItem("techstoreWishlist")
    ) || [];

    const icon = button.querySelector("i");

    if (wishlist.includes(id)) {

        icon.className = "bi bi-heart-fill";

        button.classList.add("wish-active");

    } else {

        icon.className = "bi bi-heart";

        button.classList.remove("wish-active");

    }

}


// 3. FILTER AND SORT

function filterAndSortProducts() {

    const search = searchInput.value.toLowerCase().trim();

    const categoryInput = document.querySelector(
        'input[name="category"]:checked'
    );

    const selectedCategory = categoryInput
        ? categoryInput.value
        : "all";

    const maxPrice = Number(priceFilter.value);

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.brand.toLowerCase().includes(search);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesPrice = product.price <= maxPrice;

        return matchesSearch && matchesCategory && matchesPrice;

    });


    const sort = sortProducts.value;

    if (sort === "low") {

        filtered.sort((a, b) => a.price - b.price);

    }

    if (sort === "high") {

        filtered.sort((a, b) => b.price - a.price);

    }

    if (sort === "name") {

        filtered.sort((a, b) => a.name.localeCompare(b.name));

    }

    displayProducts(filtered);

}


// 4. SEARCH EVENT

searchInput.addEventListener("input", filterAndSortProducts);


// 5. PRICE FILTER

priceFilter.addEventListener("input", () => {

    priceValue.textContent =
        Number(priceFilter.value).toLocaleString("en-US") + " DT";

    filterAndSortProducts();

});


// 6. SORT EVENT

sortProducts.addEventListener("change", filterAndSortProducts);


// 7. CATEGORY EVENTS

document.querySelectorAll('input[name="category"]').forEach(input => {

    input.addEventListener("change", filterAndSortProducts);

});


// 8. RESET FILTERS

document.getElementById("resetFilters").addEventListener("click", () => {

    searchInput.value = "";

    document.querySelector(
        'input[name="category"][value="all"]'
    ).checked = true;

    priceFilter.value = 5000;

    priceValue.textContent = "5000 DT";

    sortProducts.value = "default";

    filterAndSortProducts();

});


// 9. INITIALIZE SHOP PAGE

filterAndSortProducts();
