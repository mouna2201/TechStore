
// ============================================
// TECHSTORE - MAIN JAVASCRIPT
// ============================================


// 1. INITIALIZE CART

let cart = JSON.parse(
    localStorage.getItem("techstoreCart")
) || [];


// 2. UPDATE CART COUNTER

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, product) => total + product.quantity,
        0
    );

    const counter = document.getElementById("cartCount");

    if (counter) {
        counter.textContent = totalItems;
    }

}


// 3. SAVE CART

function saveCart() {

    localStorage.setItem(
        "techstoreCart",
        JSON.stringify(cart)
    );

    updateCartCount();

}


// 4. ADD PRODUCT TO CART

function addToCart(name, price, quantity = 1) {

    quantity = Math.max(1, Math.min(99, Number(quantity) || 1));

    const existingProduct = cart.find(
        product => product.name === name
    );

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({

            name: name,
            price: Number(price),
            quantity: quantity

        });

    }

    saveCart();

    alert(
        quantity + " x " + name + " added to your cart!"
    );

}


// 5. NEWSLETTER

const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        alert("Thank you for subscribing: " + email);

        newsletterForm.reset();

    });

}


// 6. INITIALIZE

updateCartCount();
