
/* =========================
   PINK BOUTIQUE
   JavaScript
========================= */

// Shopping Cart
let cart = [];

// Add Product To Cart
function addToCart(name, price) {

    let product = cart.find(item => item.name === name);

    if (product) {
        product.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartCount();

    Swal.fire({
        title: "Added Successfully!",
        text: name + " has been added to your cart.",
        icon: "success",
        confirmButtonColor: "#c85c85"
    });
}


// Update Cart Count
function updateCartCount() {

    let total = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    document.getElementById("cart-count").textContent = total;
}


// Show Cart
function showCart() {

    if (cart.length === 0) {

        Swal.fire({
            title: "Your Cart Is Empty",
            text: "Choose your favorite products first!",
            icon: "info",
            confirmButtonColor: "#c85c85"
        });

        return;
    }

    let details = cart.map(item => {

        return `
            <div style="padding:12px; border-bottom:1px solid #f3dce5;">
                <strong>${item.name}</strong>
                <p>Price: $${item.price}</p>
                <p>Quantity: ${item.quantity}</p>
                <p>Subtotal: $${item.price * item.quantity}</p>
            </div>
        `;

    }).join("");

    let total = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    Swal.fire({
        title: "Your Shopping Cart",
        html: details + `
            <h3 style="color:#c85c85; margin-top:15px;">
                Total: $${total}
            </h3>
        `,
        showCancelButton: true,
        confirmButtonText: "Clear Cart",
        cancelButtonText: "Continue Shopping",
        confirmButtonColor: "#c85c85",
        cancelButtonColor: "#c9a66b"
    }).then((result) => {

        if (result.isConfirmed) {

            cart = [];

            updateCartCount();

            Swal.fire({
                title: "Cart Cleared!",
                text: "Your shopping cart is now empty.",
                icon: "success",
                confirmButtonColor: "#c85c85"
            });
        }
    });
}


// Search Products
function searchProducts() {
    filterProducts();
}


// Filter Products
function filterProducts() {

    let searchValue = document
        .getElementById("search-input")
        .value.toLowerCase()
        .trim();

    let selectedCategory = document
        .getElementById("category-filter")
        .value;

    let products = document.querySelectorAll(".product-card");

    let visibleProducts = 0;

    products.forEach(product => {

        let productName = product
            .querySelector("h3")
            .textContent.toLowerCase();

        let productCategory = product.dataset.category;

        let matchesSearch = productName.includes(searchValue);

        let matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            product.style.display = "block";

            visibleProducts++;

        } else {

            product.style.display = "none";
        }

    });

    document.getElementById("no-products").hidden =
        visibleProducts !== 0;
}


// Search While Typing
document
    .getElementById("search-input")
    .addEventListener("input", filterProducts);


// Filter When Selecting Category
document
    .getElementById("category-filter")
    .addEventListener("change", filterProducts);
