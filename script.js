let cart = [];
const cartButton = document.getElementById("cartButton");
const cartModal = document.getElementById("cartModal");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
        const productId = button.getAttribute("data-product");
        const productPrice = parseFloat(button.getAttribute("data-price"));
        
        addToCart(productId, productPrice);
    });
});

function addToCart(productId, productPrice) {
    // Check if the product is already in the cart
    const existingProductIndex = cart.findIndex(item => item.productId === productId);
    if (existingProductIndex !== -1) {
        cart[existingProductIndex].quantity += 1;
    } else {
        cart.push({
            productId: productId,
            price: productPrice,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {
    cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);

    cartItems.innerHTML = '';
    let totalAmount = 0;
    
    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `Product ${item.productId} - $${item.price} x ${item.quantity}`;
        cartItems.appendChild(li);
        totalAmount += item.price * item.quantity;
    });

    cartTotal.textContent = totalAmount.toFixed(2);
}

cartButton.addEventListener("click", () => {
    cartModal.style.display = "flex";
});

document.getElementById("closeCart").addEventListener("click", () => {
    cartModal.style.display = "none";
});

document.getElementById("checkoutButton").addEventListener("click", () => {
    alert("Proceeding to checkout!");
    cart = [];
    updateCart();
    cartModal.style.display = "none";
});
