
// ============================================
// TECHSTORE - SHOPPING CART
// ============================================


// 1. RÉCUPÉRER LES ÉLÉMENTS HTML

// On récupère les zones HTML dans lesquelles on va afficher
// les produits et les différents prix.

const cartItemsContainer = document.getElementById("cartItems");

const subtotalElement = document.getElementById("cartSubtotal");

const shippingElement = document.getElementById("cartShipping");

const totalElement = document.getElementById("cartTotal");

const clearCartButton = document.getElementById("clearCartBtn");

const checkoutButton = document.getElementById("checkoutBtn");


// 2. FORMATER LES PRIX

// Cette fonction transforme un nombre en prix tunisien.
// Exemple : 3299 devient 3,299.000 DT.

function formatPrice(price) {

    return Number(price).toLocaleString("en-US", {
        minimumFractionDigits: 3,
        maximumFractionDigits: 3
    }) + " DT";

}


// 3. AFFICHER LES PRODUITS DU PANIER

function displayCart() {

    // On vide d'abord le contenu HTML précédent.
    cartItemsContainer.innerHTML = "";

    // On vérifie si le panier est vide.
    if (cart.length === 0) {

        // Message affiché lorsque le panier ne contient aucun produit.
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>

                <p>You haven't added any products yet.</p>

                <a href="shop.html" class="checkout-btn">
                    Start Shopping
                </a>
            </div>
        `;

        // On actualise les prix à zéro.
        updateCartSummary();

        // On désactive le bouton Checkout.
        checkoutButton.classList.add("disabled");

        checkoutButton.setAttribute("aria-disabled", "true");

        checkoutButton.style.pointerEvents = "none";

        // On masque le bouton Clear Cart.
        clearCartButton.style.display = "none";

        // On arrête la fonction ici.
        return;
    }


    // Si le panier contient des produits, on réactive Checkout.
    checkoutButton.classList.remove("disabled");

    checkoutButton.removeAttribute("aria-disabled");

    checkoutButton.style.pointerEvents = "auto";

    // On affiche le bouton Clear Cart.
    clearCartButton.style.display = "inline-block";


    // 4. PARCOURIR LES PRODUITS

    // forEach permet de parcourir chaque produit du tableau cart.
    // product représente le produit actuel.

    cart.forEach((product, index) => {

        // On recherche les informations du produit dans products.js.
        // Cela permet de récupérer son image et sa catégorie.

        const productInfo = products.find(
            item => item.name === product.name
        );

        // Si le produit est trouvé, on utilise son image.
        // Sinon, on affiche une image de remplacement.

        const productImage = productInfo
            ? productInfo.image
            : "https://placehold.co/150x150?text=Product";


        // Calcul du prix total de cette ligne.
        // Exemple : 2 produits à 100 DT = 200 DT.

        const lineTotal = product.price * product.quantity;


        // 5. CRÉER LE HTML DU PRODUIT

        const productHTML = `

            <div class="cart-item">

                <!-- Image du produit -->
                <img
                    src="${productImage}"
                    alt="${product.name}"
                    class="cart-product-image"
                >

                <!-- Informations du produit -->
                <div class="cart-product-info">

                    <h3>${product.name}</h3>

                    <p>${formatPrice(product.price)} / unit</p>

                    <strong>${formatPrice(lineTotal)}</strong>

                </div>


                <!-- Contrôle de la quantité -->
                <div class="cart-quantity">

                    <!-- Bouton pour diminuer la quantité -->
                    <button
                        class="quantity-btn"
                        data-action="decrease"
                        data-index="${index}"
                        aria-label="Decrease quantity"
                    >
                        −
                    </button>

                    <!-- Quantité actuelle -->
                    <span>${product.quantity}</span>

                    <!-- Bouton pour augmenter la quantité -->
                    <button
                        class="quantity-btn"
                        data-action="increase"
                        data-index="${index}"
                        aria-label="Increase quantity"
                    >
                        +
                    </button>

                </div>


                <!-- Bouton de suppression -->
                <button
                    class="remove-btn"
                    data-action="remove"
                    data-index="${index}"
                >
                    Remove
                </button>

            </div>

        `;


        // On ajoute le HTML du produit dans la page.
        cartItemsContainer.innerHTML += productHTML;

    });


    // 6. ACTUALISER LE RÉSUMÉ DES PRIX

    updateCartSummary();

}


// 7. CALCULER LE SOUS-TOTAL, LA LIVRAISON ET LE TOTAL

function updateCartSummary() {

    // reduce() additionne les prix de tous les produits.
    // Chaque prix est multiplié par sa quantité.

    const subtotal = cart.reduce((total, product) => {

        return total + (product.price * product.quantity);

    }, 0);


    // Règle de livraison choisie pour notre projet :
    // livraison gratuite à partir de 500 DT.
    // Sinon, les frais sont de 8 DT.

    // Il s'agit d'une règle de démonstration académique.

    const shipping = subtotal === 0 || subtotal >= 500
        ? 0
        : 8;


    // Calcul du prix final.
    const total = subtotal + shipping;


    // Afficher les prix dans les éléments HTML.

    subtotalElement.textContent = formatPrice(subtotal);

    shippingElement.textContent = formatPrice(shipping);

    totalElement.textContent = formatPrice(total);


    // Mettre à jour le compteur dans la navbar.
    updateCartCount();

}


// 8. GÉRER LES BOUTONS DU PANIER

// On utilise un seul écouteur d'événement sur le conteneur.
// Cela fonctionne même lorsque les boutons sont créés dynamiquement.

cartItemsContainer.addEventListener("click", function(event) {

    // On vérifie si l'utilisateur a cliqué sur un bouton d'action.
    const button = event.target.closest("button[data-action]");

    // Si le clic ne concerne pas un bouton, on arrête.
    if (!button) {
        return;
    }

    // On récupère l'action et l'index du produit.
    const action = button.dataset.action;

    const index = Number(button.dataset.index);


    // On vérifie que l'index correspond à un produit existant.
    if (!Number.isInteger(index) || !cart[index]) {
        return;
    }


    // ACTION 1 : AUGMENTER LA QUANTITÉ

    if (action === "increase") {

        // On limite la quantité à 99.
        if (cart[index].quantity < 99) {
            cart[index].quantity++;
        }

    }


    // ACTION 2 : DIMINUER LA QUANTITÉ

    else if (action === "decrease") {

        // On ne permet pas une quantité inférieure à 1.
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        }

    }


    // ACTION 3 : SUPPRIMER UN PRODUIT

    else if (action === "remove") {

        // splice() supprime un élément du tableau.
        // 1 signifie qu'on supprime un seul produit.

        cart.splice(index, 1);

    }


    // On sauvegarde les changements dans localStorage.
    saveCart();

    // On réaffiche le panier avec les nouvelles informations.
    displayCart();

});


// 9. VIDER COMPLÈTEMENT LE PANIER

clearCartButton.addEventListener("click", function() {

    // Demander confirmation avant la suppression.
    const confirmation = confirm(
        "Are you sure you want to clear your cart?"
    );

    // Si l'utilisateur confirme, on vide le tableau.
    if (confirmation) {

        cart = [];

        // Sauvegarder le panier vide.
        saveCart();

        // Réafficher la page.
        displayCart();

    }

});


// 10. INITIALISER LA PAGE

// Cette fonction s'exécute au chargement de la page.
// Elle affiche immédiatement les produits enregistrés.

displayCart();
