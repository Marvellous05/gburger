const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

// Menu filtering
const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".food-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(btn => btn.classList.remove("active"));
    filter.classList.add("active");

    const category = filter.dataset.filter;
    cards.forEach(card => {
      card.style.display = category === "all" || card.dataset.category === category ? "" : "none";
    });
  });
});

// Simple demo cart
const cart = document.getElementById("cart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const floatingCart = document.getElementById("floatingCart");
const cartClose = document.getElementById("cartClose");
const checkout = document.getElementById("checkout");

let order = [];

function naira(value) {
  return "₦" + value.toLocaleString("en-NG");
}

function renderCart() {
  if (!order.length) {
    cartItems.innerHTML = '<p class="empty">Your order is empty.</p>';
  } else {
    cartItems.innerHTML = order.map((item, index) => `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <div>${naira(item.price)}</div>
          <button class="remove" onclick="removeItem(${index})">Remove</button>
        </div>
        <strong>× ${item.qty}</strong>
      </div>
    `).join("");
  }

  const total = order.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = order.reduce((sum, item) => sum + item.qty, 0);
  cartTotal.textContent = naira(total);
  cartCount.textContent = count;
}

function addItem(name, price) {
  const existing = order.find(item => item.name === name);
  if (existing) existing.qty++;
  else order.push({ name, price, qty: 1 });
  renderCart();
  cart.classList.add("open");
}

window.removeItem = function(index) {
  order.splice(index, 1);
  renderCart();
};

document.querySelectorAll(".add-btn").forEach(button => {
  button.addEventListener("click", () => {
    addItem(button.dataset.item, Number(button.dataset.price));
  });
});

floatingCart.addEventListener("click", () => cart.classList.add("open"));
cartClose.addEventListener("click", () => cart.classList.remove("open"));

checkout.addEventListener("click", () => {
  if (!order.length) {
    alert("Please add an item to your order first.");
    return;
  }

  const lines = order.map(item => `${item.qty}x ${item.name} - ${naira(item.price * item.qty)}`);
  const total = order.reduce((sum, item) => sum + item.price * item.qty, 0);
  const message = `Hello GBurger, I'd like to place an order:%0A%0A${lines.join("%0A")}%0A%0ATotal: ${naira(total)}`;

  window.open(`https://wa.me/2348072714899?text=${message}`, "_blank");
});
