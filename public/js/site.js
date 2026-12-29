// Carrito de demostración compartido entre las páginas que muestran productos.
const storageKey = "pendulo-cart";
const readCart = () => {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
};
let cart = readCart();
const money = (amount) => "$" + amount.toLocaleString("es-AR");

// Actualiza el panel, el contador y la selección guardada en el navegador.
function renderCart() {
  const list = document.getElementById("cartItems");
  const totalLabel = document.getElementById("cartTotal");
  const emptyMessage = document.querySelector(".cart-empty");
  const count = document.querySelector("[data-cart-count]");
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (count) count.textContent = totalCount;
  if (!list || !totalLabel || !emptyMessage) return;

  list.replaceChildren();
  let total = 0;
  cart.forEach((item) => {
    total += item.price * item.quantity;
    const row = document.createElement("article");
    row.className = "cart-item";
    const image = document.createElement("img");
    image.src = item.image;
    image.alt = "";
    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.name;
    const quantity = document.createElement("p");
    quantity.textContent = `${money(item.price)} · Cantidad: ${item.quantity}`;
    const subtotal = document.createElement("strong");
    subtotal.textContent = money(item.price * item.quantity);
    details.append(title, quantity);
    row.append(image, details, subtotal);
    list.append(row);
  });
  emptyMessage.hidden = cart.length > 0;
  totalLabel.textContent = money(total);
  localStorage.setItem(storageKey, JSON.stringify(cart));
}

// Los botones de las tarjetas añaden una unidad y abren el carrito.
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {
    const name = button.dataset.name;
    const existing = cart.find((item) => item.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({ name, price: Number(button.dataset.price), image: button.dataset.image, quantity: 1 });
    renderCart();
    const panel = document.getElementById("cartPanel") || document.getElementById("carrito");
    if (panel && window.bootstrap && !panel.classList.contains("show")) bootstrap.Offcanvas.getOrCreateInstance(panel).show();
  });
});

// Vaciar y finalizar son acciones locales, sin pagos ni envío de datos.
document.getElementById("clearCart")?.addEventListener("click", () => {
  cart = [];
  renderCart();
});
document.getElementById("checkoutCart")?.addEventListener("click", () => {
  alert(cart.length ? "Gracias por tu interés. Esta compra es una simulación." : "Tu carrito está vacío.");
});
renderCart();
