
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 999,
        image: "https://placehold.co/300x200?text=Headphones"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "https://placehold.co/300x200?text=Smart+Watch"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://placehold.co/300x200?text=Shoes"
    },
    {
        id: 4,
        name: "Travel Backpack",
        price: 799,
        image: "https://placehold.co/300x200?text=Backpack"
    }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const totalPrice = document.getElementById("total-price");
const modal = document.getElementById("checkout-modal");

function displayProducts() {
    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    updateCart();
}

function updateCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty">Your cart is empty.</p>';
    }

    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <p>
                ${item.name} - ₹${item.price}
                <button onclick="removeItem(${index})">Remove</button>
            </p>
        `;
    });

    cartCount.textContent = cart.length;

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalPrice.textContent = total;
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const details = document.getElementById("checkout-details");
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    details.innerHTML = cart.map(item =>
        `<p>${item.name} - ₹${item.price}</p>`
    ).join("");

    document.getElementById("checkout-total").textContent =
        "Total: ₹" + total;

    modal.style.display = "flex";
});

document.getElementById("close-modal").addEventListener("click", () => {
    modal.style.display = "none";
});

document.getElementById("confirm-btn").addEventListener("click", () => {
    alert("Order placed successfully!");
    cart = [];
    updateCart();
    modal.style.display = "none";
});

displayProducts();
