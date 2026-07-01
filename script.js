let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ---------------- CART ---------------- */

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart 🛒");
}

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function clearCart() {
    localStorage.removeItem("cart");
    cart = [];

    const cartItemsDiv = document.getElementById("cartItems");
    if (cartItemsDiv) cartItemsDiv.innerHTML = "";

    const totalPrice = document.getElementById("totalPrice");
    if (totalPrice) totalPrice.innerText = "Total: ₹0";

    alert("Cart cleared!");
}

/* ---------------- REGISTER ---------------- */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const userData = {
            username: document.getElementById("username").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        try {

            const response = await fetch(
                "http://localhost:5000/api/users/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            const data = await response.json();

            alert(data.message);

            registerForm.reset();

        } catch (error) {

            alert("Registration failed!");

        }

    });

}

/* ---------------- LOGIN ---------------- */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async (e) => {

        e.preventDefault();

        const userData = {
            email: document.getElementById("loginEmail").value,
            password: document.getElementById("loginPassword").value
        };

        try {

            const response = await fetch(
                "http://localhost:5000/api/users/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            const data = await response.json();

            alert(data.message);

            localStorage.setItem("token", data.token);

            window.location.href = "index.html";

        } catch (error) {

            alert("Login failed!");

        }

    });

}

/* ---------------- PRODUCTS ---------------- */

const productsDiv = document.getElementById("products");

if (productsDiv) {

    fetch("http://localhost:5000/api/products")
        .then(response => response.json())
        .then(products => {

            productsDiv.innerHTML = "";

            products.forEach((product, index) => {

                
                
                
                productsDiv.innerHTML += `
                <div class="card">

                 <a href="product.html?id=${index}">
                  <img src="${product.image}" width="200">
                 </a>

                </div>
                 `;

            });

        })
        .catch(err => console.log(err));

}

/* ---------------- CART PAGE ---------------- */

const cartItemsDiv = document.getElementById("cartItems");

if (cartItemsDiv) {

    let total = 0;

    cartItemsDiv.innerHTML = "";

    cart.forEach(item => {

        total += item.price;

        cartItemsDiv.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>
        `;

    });

    document.getElementById("totalPrice").innerText =
        "Total: ₹" + total;

}

/* ---------------- PLACE ORDER ---------------- */

async function placeOrder() {

    let total = 0;

    cart.forEach(item => {
        total += item.price;
    });

    const orderData = {

        userId: "123",

        products: cart.map(item => item.name),

        totalPrice: total

    };

    try {

        const response = await fetch(
            "http://localhost:5000/api/orders/place",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(orderData)
            }
        );

        const data = await response.json();

        alert(data.message);

        localStorage.removeItem("cart");

        window.location.reload();

    } catch (error) {

        alert("Order failed");

    }

}

/* ---------------- PRODUCT POPUP ---------------- */

let productData = [];

function openPopup(id) {

    const p = productData[id];

    document.getElementById("popupTitle").innerText = p.name;

    document.getElementById("popupDesc").innerText = p.description;

    document.getElementById("popupPrice").innerText = "₹" + p.price;

    document.getElementById("popup").style.display = "flex";

}

function closePopup() {

    document.getElementById("popup").style.display = "none";

}