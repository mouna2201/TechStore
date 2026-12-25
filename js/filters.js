
// TECHSTORE FILTER SYSTEM

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");
const priceValue = document.getElementById("priceValue");
const sortProducts = document.getElementById("sortProducts");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");

function displayProducts(items) {

    productList.innerHTML = "";

    productCount.textContent =
        `Showing ${items.length} products`;

    noProducts.hidden = items.length !== 0;

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "col-12 col-sm-6 col-xl-4";

        card.innerHTML = `
            <div class="product-card">

                <div class="product-image">

                    ${product.badge ?
                        `<span class="product-tag">${product.badge}</span>`
                        : ""}

                    <img src="${product.image}"
                         alt="${product.name}">

                    <button class="favorite-btn"
                        aria-label="Add to favorites">
                        <i class="bi bi-heart"></i>
                    </button>

                </div>

                <div class="product-info">

                    <small>${product.category.toUpperCase()}</small>

                    <h5>${product.name}</h5>

                    <div class="rating">★★★★★
                        <span>Customer favorite</span>
                    </div>

                    <div class="product-bottom">

                        <strong>${product.price.toLocaleString("en-US", {
                            minimumFractionDigits: 3
                        })} DT</strong>

                        <button class="add-btn"
                            aria-label="Add to cart"
                            onclick="addToCart('${product.name}', ${product.price})">

                            <i class="bi bi-plus-lg"></i>

                        </button>

                    </div>

                </div>

            </div>
        `;

        productList.appendChild(card);
    });
}


function filterAndSortProducts() {

    const search = searchInput.value.toLowerCase();

    const selectedCategory =
        document.querySelector('input[name="category"]:checked').value;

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


// EVENTS

searchInput.addEventListener("input", filterAndSortProducts);

priceFilter.addEventListener("input", () => {

    priceValue.textContent =
        Number(priceFilter.value).toLocaleString("en-US") + " DT";

    filterAndSortProducts();
});

sortProducts.addEventListener("change", filterAndSortProducts);

document.querySelectorAll('input[name="category"]').forEach(input => {
    input.addEventListener("change", filterAndSortProducts);
});


// RESET FILTERS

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


// INITIAL DISPLAY

filterAndSortProducts();
