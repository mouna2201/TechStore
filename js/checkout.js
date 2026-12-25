
// ============================================
// TECHSTORE - CHECKOUT JAVASCRIPT
// ============================================


// 1. FORMAT PRICE
// Convert prices into Tunisian Dinar format.
function formatCheckoutPrice(price) {
    return Number(price).toFixed(3) + " DT";
}


// 2. GET HTML ELEMENTS
const checkoutItems = document.getElementById("checkoutItems");

const checkoutSubtotal = document.getElementById("checkoutSubtotal");

const checkoutShipping = document.getElementById("checkoutShipping");

const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutForm = document.getElementById("checkoutForm");

const orderConfirmation = document.getElementById("orderConfirmation");


// 3. CALCULATE SUBTOTAL
function calculateCheckoutSubtotal() {

    return cart.reduce(function(total, product) {

        return total + product.price * product.quantity;

    }, 0);

}


// 4. DISPLAY PRODUCTS
function displayCheckoutProducts() {

    // If the cart is empty, return the user to the cart page.
    if (cart.length === 0) {

        window.location.href = "cart.html";

        return;
    }

    // Clear previous content.
    checkoutItems.innerHTML = "";

    // Display each product in the cart.
    cart.forEach(function(product) {

        // Find the corresponding product image.
        const productInfo = products.find(function(item) {
            return item.name === product.name;
        });

        // Use a fallback image if no image is found.
        const image = productInfo
            ? productInfo.image
            : "https://placehold.co/100x100?text=Product";

        // Create product HTML.
        checkoutItems.innerHTML += `
            <div class="checkout-product">

                <img src="${image}" alt="${product.name}">

                <div class="checkout-product-info">

                    <h6>${product.name}</h6>

                    <p>
                        Quantity: ${product.quantity}
                    </p>

                </div>

                <strong>
                    ${formatCheckoutPrice(product.price * product.quantity)}
                </strong>

            </div>
        `;

    });

    // Update the order totals.
    updateCheckoutTotals();
}


// 5. UPDATE TOTALS
function updateCheckoutTotals() {

    // Calculate subtotal.
    const subtotal = calculateCheckoutSubtotal();

    // Same shipping policy as the cart page:
    // Free shipping for orders of 500 DT or more.
    const shipping = subtotal >= 500 ? 0 : 8;

    // Calculate final total.
    const total = subtotal + shipping;

    // Display amounts.
    checkoutSubtotal.textContent = formatCheckoutPrice(subtotal);

    checkoutShipping.textContent = formatCheckoutPrice(shipping);

    checkoutTotal.textContent = formatCheckoutPrice(total);
}


// 6. HANDLE ORDER SUBMISSION
checkoutForm.addEventListener("submit", function(event) {

    // Prevent page refresh.
    event.preventDefault();

    // Do not submit an empty cart.
    if (cart.length === 0) {

        alert("Your cart is empty!");

        window.location.href = "shop.html";

        return;
    }

    // Get customer information.
    const customer = {

        firstName: document.getElementById("firstName").value.trim(),

        lastName: document.getElementById("lastName").value.trim(),

        email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        address: document.getElementById("address").value.trim(),

        city: document.getElementById("city").value.trim(),

        postalCode: document.getElementById("postalCode").value.trim()

    };


    // Get selected payment method.
    const paymentMethod = document.querySelector(
        'input[name="payment"]:checked'
    ).value;


    // Calculate order amounts.
    const subtotal = calculateCheckoutSubtotal();

    const shipping = subtotal >= 500 ? 0 : 8;

    const total = subtotal + shipping;


    // Generate a simple order number.
    const orderNumber = "TS-" + Date.now();


    // Create the order object.
    const order = {

        orderNumber: orderNumber,

        customer: customer,

        products: cart.map(function(product) {
            return { ...product };
        }),

        subtotal: subtotal,

        shipping: shipping,

        total: total,

        paymentMethod: paymentMethod,

        date: new Date().toLocaleString()

    };


    // Get existing orders from localStorage.
    let orders = JSON.parse(
        localStorage.getItem("techstoreOrders")
    ) || [];


    // Add the new order.
    orders.push(order);


    // Save orders in localStorage.
    localStorage.setItem(
        "techstoreOrders",
        JSON.stringify(orders)
    );


    // Empty the cart.
    cart = [];

    saveCart();


    // Hide the checkout form and summary.
    checkoutForm.closest(".checkout-card").style.display = "none";

    document.querySelector(".order-summary").style.display = "none";


    // Display confirmation.
    document.getElementById("orderNumber").textContent = orderNumber;

    orderConfirmation.hidden = false;


    // Show success message.
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// 7. INITIALIZE CHECKOUT PAGE
displayCheckoutProducts();
