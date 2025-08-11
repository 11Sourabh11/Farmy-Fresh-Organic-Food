// 🔄 Add to Cart
let cartItems = [];

function addToCart(item) {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login first to add items to your cart.");
    return;
  }

  cartItems.push(item);
  document.getElementById("cart-count").innerText = cartItems.length;
  saveCartToBackend(cartItems);
}

function saveCartToBackend(items) {
  const token = localStorage.getItem("token");

  fetch("http://localhost:5000/api/cart/save", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ items }),
  })
    .then((res) => res.json())
    .then((data) => console.log(data.message))
    .catch(() => alert("Failed to save cart."));
}

// 🛒 Show Cart Items
function showCartItems() {
  if (cartItems.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Items in Cart:\n" + cartItems.join("\n"));
}

// 🔔 Newsletter Subscribe
document.addEventListener("DOMContentLoaded", () => {
  const subscribeForm = document.getElementById("subscribeForm");

  if (subscribeForm) {
    subscribeForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const email = document.getElementById("emailInput").value;
      const message = document.getElementById("responseMsg");

      try {
        const res = await fetch("http://localhost:5000/api/subscribe", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });

        const data = await res.json();
        message.textContent = data.message;
        message.style.display = "block";
        message.style.color = res.status === 201 ? "green" : "orange";
        document.getElementById("emailInput").value = "";
      } catch (err) {
        message.textContent = "Something went wrong. Try again.";
        message.style.display = "block";
        message.style.color = "red";
      }
    });
  }

  // ✅ Show if already logged in
  const token = localStorage.getItem("token");
  if (token) {
    document.getElementById("auth-msg").textContent = "✅ Logged in";
    document.getElementById("logout-btn").style.display = "inline-block";
  }
});

// 🔐 Register
function register() {
  const email = document.getElementById("auth-email").value;
  const password = document.getElementById("auth-password").value;

  fetch("http://localhost:5000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((res) =>
      res.json().then((data) => ({ status: res.status, body: data }))
    )
    .then(({ status, body }) => {
      if (status === 201) {
        document.getElementById("auth-msg").textContent =
          "✅ Registered successfully!";
      } else if (status === 409) {
        document.getElementById("auth-msg").textContent =
          "⚠️ User already exists. Please login.";
      } else {
        document.getElementById("auth-msg").textContent =
          body.message || "Something went wrong.";
      }
    })
    .catch(() => {
      document.getElementById("auth-msg").textContent = "Something went wrong.";
    });
}

// 🔐 Login
function login() {
  const email = document.getElementById("auth-email").value;
  const password = document.getElementById("auth-password").value;

  fetch("http://localhost:5000/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.token) {
        localStorage.setItem("token", data.token);
        document.getElementById("auth-msg").textContent =
          "✅ Login successful!";
        document.getElementById("logout-btn").style.display = "inline-block";
      } else {
        document.getElementById("auth-msg").textContent = data.message;
      }
    })
    .catch(() => {
      document.getElementById("auth-msg").textContent = "Something went wrong.";
    });
}

// 🔓 Logout
function logout() {
  localStorage.removeItem("token");
  document.getElementById("auth-msg").textContent = "Logged out!";
  document.getElementById("logout-btn").style.display = "none";
  document.getElementById("cart-count").innerText = "0";
  cartItems = [];
}

// 👁 Toggle Auth Form
function toggleAuthForm() {
  const form = document.getElementById("auth-form-container");
  if (form) form.classList.toggle("hidden");
}
