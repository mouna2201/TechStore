
/* =====================================================
   TECHSTORE - CENTRAL PRODUCT CATALOG
   Version améliorée
   ===================================================== */

/*
  Ce fichier constitue la source unique des produits.

  Il est utilisé par :
  - index.html
  - shop.html
  - product.html
  - cart.html
  - wishlist.html
  - compare.html

  IMPORTANT :
  Les identifiants des produits doivent rester uniques.
*/

const products = [

    {
        id: 1,
        name: "iPhone 15 Pro",
        category: "Smartphones",
        price: 3299,
        brand: "Apple",
        image: "images/products/iphone-15-pro.jpg",
        badge: "Best Seller"
    },

    {
        id: 2,
        name: "Samsung Galaxy S24",
        category: "Smartphones",
        price: 2799,
        brand: "Samsung",
        image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600",
        badge: "New"
    },

    {
        id: 3,
        name: "MacBook Pro",
        category: "Laptops",
        price: 4999,
        brand: "Apple",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600",
        badge: "Premium"
    },

    {
        id: 4,
        name: "Dell XPS 15",
        category: "Laptops",
        price: 3899,
        brand: "Dell",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600",
        badge: ""
    },

    {
        id: 5,
        name: "Sony Wireless Headphones",
        category: "Accessories",
        price: 599,
        brand: "Sony",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
        badge: "Popular"
    },

    {
        id: 6,
        name: "Apple Watch",
        category: "Accessories",
        price: 899,
        brand: "Apple",
        image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600",
        badge: ""
    },

    {
        id: 7,
        name: "Gaming Headset",
        category: "Gaming",
        price: 349,
        brand: "Logitech",
        image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600",
        badge: "Gaming"
    },

    {
        id: 8,
        name: "Gaming Controller",
        category: "Gaming",
        price: 259,
        brand: "Sony",
        image: "https://images.unsplash.com/photo-1600080972464-8e5f35f63d08?w=600",
        badge: ""
    },

    {
        id: 9,
        name: "Wireless Earbuds",
        category: "Accessories",
        price: 299,
        brand: "Samsung",
        image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600",
        badge: "New"
    },

    {
        id: 10,
        name: "Gaming Laptop",
        category: "Laptops",
        price: 4299,
        brand: "ASUS",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600",
        badge: "Gaming"
    },

    {
        id: 11,
        name: "Smart Speaker",
        category: "Accessories",
        price: 399,
        brand: "Amazon",
        image: "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=600",
        badge: ""
    },

    {
        id: 12,
        name: "Mechanical Keyboard",
        category: "Gaming",
        price: 189,
        brand: "Logitech",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600",
        badge: "Popular"
    }

];


/* =====================================================
   PRODUCT HELPER FUNCTIONS
   ===================================================== */

/*
  Retrieve a product using its unique ID.
*/

function getProductById(productId) {

    return products.find(product =>
        Number(product.id) === Number(productId)
    ) || null;

}


/*
  Retrieve products belonging to a category.
*/

function getProductsByCategory(category) {

    if (!category || category === "all") {
        return [...products];
    }

    return products.filter(product =>
        product.category.toLowerCase() === category.toLowerCase()
    );

}


/*
  Search products by name or brand.
*/

function searchProducts(searchTerm) {

    const term = String(searchTerm || "")
        .trim()
        .toLowerCase();

    if (!term) {
        return [...products];
    }

    return products.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term)
    );

}


/*
  Format prices consistently in Tunisian Dinars.
*/

function formatProductPrice(price) {

    const numericPrice = Number(price);

    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
        return "Price unavailable";
    }

    return numericPrice.toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";

}


/*
  Retrieve all available categories without duplicates.
*/

function getProductCategories() {

    return [...new Set(
        products.map(product => product.category)
    )];

}


/* =====================================================
   DATA VALIDATION
   ===================================================== */

function validateProductCatalog() {

    const ids = products.map(product => product.id);

    const uniqueIds = new Set(ids);

    if (uniqueIds.size !== products.length) {
        console.error("TechStore: Duplicate product IDs detected.");
        return false;
    }

    const invalidProducts = products.filter(product =>
        !Number.isInteger(product.id) ||
        !product.name ||
        !product.category ||
        !product.brand ||
        !Number.isFinite(Number(product.price)) ||
        Number(product.price) < 0 ||
        !product.image
    );

    if (invalidProducts.length > 0) {
        console.error(
            "TechStore: Invalid products detected.",
            invalidProducts
        );

        return false;
    }

    return true;

}


// Check the catalog when the file is loaded.
if (!validateProductCatalog()) {
    console.error("TechStore: Product catalog validation failed.");
} else {
    console.info(
        `TechStore: ${products.length} products successfully loaded.`
    );
}
