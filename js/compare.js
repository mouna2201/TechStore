// =================================
// TECHSTORE - COMPARE PAGE
// (load after main.js: it provides addToCart)
// =================================

(function () {

    // Demo data.
    // specs: [label, unit, best] -> best = "max", "min" or "" (no highlight)
    const categories = {
        smartphones: {
            label: "Smartphones",
            icon: "bi-phone",
            specs: [
                ["Screen", "inches", ""],
                ["Storage", "GB", "max"],
                ["RAM", "GB", "max"],
                ["Camera", "MP", "max"],
                ["Battery", "mAh", "max"],
                ["Weight", "g", "min"]
            ],
            products: [
                { name: "Premium Smartphone", price: 1899, values: [6.7, 256, 12, 108, 5000, 195] },
                { name: "Lite Smartphone", price: 899, values: [6.5, 128, 6, 50, 5000, 188] },
                { name: "Ultra Smartphone", price: 2799, values: [6.8, 512, 12, 200, 5200, 221] }
            ]
        },
        laptops: {
            label: "Laptops",
            icon: "bi-laptop",
            specs: [
                ["Screen", "inches", ""],
                ["Processor", "", ""],
                ["RAM", "GB", "max"],
                ["Storage (SSD)", "GB", "max"],
                ["Battery life", "hours", "max"],
                ["Weight", "kg", "min"]
            ],
            products: [
                { name: "Pro Laptop", price: 3499, values: [15.6, "8 cores", 16, 512, 12, 1.7] },
                { name: "Air Laptop", price: 2599, values: [13.3, "6 cores", 8, 256, 15, 1.2] },
                { name: "Gaming Laptop", price: 4899, values: [16, "12 cores", 32, 1024, 6, 2.4] }
            ]
        },
        headphones: {
            label: "Headphones",
            icon: "bi-headphones",
            specs: [
                ["Type", "", ""],
                ["Battery life", "hours", "max"],
                ["Noise cancelling", "", ""],
                ["Bluetooth", "", ""],
                ["Weight", "g", "min"]
            ],
            products: [
                { name: "Wireless Headphones", price: 299, values: ["Over-ear", 30, "Yes", "5.3", 250] },
                { name: "Sport Earbuds", price: 179, values: ["In-ear", 8, "No", "5.2", 10] },
                { name: "Studio Headphones", price: 649, values: ["Over-ear", 40, "Yes", "5.3", 280] }
            ]
        },
        watches: {
            label: "Smartwatches",
            icon: "bi-smartwatch",
            specs: [
                ["Screen", "inches", ""],
                ["Battery life", "days", "max"],
                ["GPS", "", ""],
                ["Water resistance", "m", "max"],
                ["Weight", "g", "min"]
            ],
            products: [
                { name: "Smart Watch", price: 449, values: [1.4, 7, "Yes", 50, 38] },
                { name: "Fit Watch", price: 249, values: [1.2, 10, "No", 30, 28] },
                { name: "Sport Watch Pro", price: 799, values: [1.5, 14, "Yes", 100, 52] }
            ]
        }
    };

    const tabs = document.getElementById("categoryTabs");
    const head = document.getElementById("compareHead");
    const body = document.getElementById("compareBody");
    const differencesOnly = document.getElementById("differencesOnly");

    let currentKey = "smartphones";
    let selected = [0, 1, 2]; // product shown in each column

    function formatPrice(price) {
        return price.toLocaleString("en-US") + ".000 DT";
    }

    function renderTabs() {
        tabs.innerHTML = Object.entries(categories).map(([key, category]) => `
            <button type="button" class="category-tab ${key === currentKey ? "active" : ""}" data-key="${key}">
                <i class="bi ${category.icon}"></i>${category.label}
            </button>
        `).join("");
    }

    // One table row; highlights the best value(s)
    function buildRow(label, values, unit, best) {
        const allEqual = values.every(value => value === values[0]);

        if (differencesOnly.checked && allEqual) {
            return "";
        }

        let bestValue = null;
        if (best && !allEqual) {
            bestValue = best === "max" ? Math.max(...values) : Math.min(...values);
        }

        const cells = values.map(value => `
            <td class="${value === bestValue ? "best-value" : ""}">${value} ${unit}</td>
        `).join("");

        return `<tr><th scope="row">${label}</th>${cells}</tr>`;
    }

    function renderTable() {
        const category = categories[currentKey];
        const products = selected.map(index => category.products[index]);

        const columns = products.map((product, column) => {
            const options = category.products.map((item, index) => `
                <option value="${index}" ${index === selected[column] ? "selected" : ""}>${item.name}</option>
            `).join("");

            return `
                <th scope="col">
                    <select class="product-select" data-column="${column}" aria-label="Product ${column + 1}">
                        ${options}
                    </select>
                    <i class="bi ${category.icon} compare-icon"></i>
                    <span class="compare-price">${formatPrice(product.price)}</span>
                    <button type="button" class="compare-add" data-column="${column}">
                        <i class="bi bi-bag-plus"></i> Add to cart
                    </button>
                </th>
            `;
        }).join("");

        head.innerHTML = `<tr><th scope="col">Product</th>${columns}</tr>`;

        body.innerHTML = category.specs.map(([label, unit, best], i) =>
            buildRow(label, products.map(product => product.values[i]), unit, best)
        ).join("");
    }

    // Change category
    tabs.addEventListener("click", function (event) {
        const button = event.target.closest(".category-tab");
        if (!button) return;

        currentKey = button.dataset.key;
        selected = [0, 1, 2];
        renderTabs();
        renderTable();
    });

    // Change a product in one column
    head.addEventListener("change", function (event) {
        const column = Number(event.target.dataset.column);
        selected[column] = Number(event.target.value);
        renderTable();
    });

    // Add to cart
    head.addEventListener("click", function (event) {
        const button = event.target.closest(".compare-add");
        if (!button) return;

        const index = selected[Number(button.dataset.column)];
        const product = categories[currentKey].products[index];
        addToCart(product.name, product.price);
    });

    differencesOnly.addEventListener("change", renderTable);

    renderTabs();
    renderTable();

})();
