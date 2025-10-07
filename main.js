/* ==========================
   Shared Cart with localStorage
   ========================== */
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product, price) {
  cart.push({ product, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  alert(`${product} has been added to your cart.`);
}

function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  if (!cartItems || !totalDisplay) return; // Skip if not on this page

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.product} - ₦${item.price.toLocaleString()}`;

    // Remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.marginLeft = "10px";
    removeBtn.onclick = () => removeFromCart(index);

    li.appendChild(removeBtn);
    cartItems.appendChild(li);

    total += item.price;
  });

  totalDisplay.textContent = `Total: ₦${total.toLocaleString()}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

// Load cart on page load
document.addEventListener("DOMContentLoaded", displayCart);

/* ==========================
   Countdown Timer
   ========================== */
const countdownDate = new Date("Oct 31, 2025 23:59:59").getTime();
setInterval(function () {
  let now = new Date().getTime();
  let distance = countdownDate - now;

  if (distance < 0) return; // Stop when expired

  let days = Math.floor(distance / (1000 * 60 * 60 * 24));
  let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  let seconds = Math.floor((distance % (1000 * 60)) / 1000);

  if (document.getElementById("days")) {
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
  }
}, 1000);

/* ==========================
   Interactive Product Showcase
   ========================== */
document.querySelectorAll(".hover-img").forEach(img => {
  const altSrc = img.getAttribute("data-alt");
  if (altSrc) {
    img.addEventListener("mouseenter", () => {
      img.dataset.original = img.src;
      img.src = altSrc;
    });
    img.addEventListener("mouseleave", () => {
      img.src = img.dataset.original;
    });
  }
});

/* ==========================
   Hamburger Menu
   ========================== */
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  document.querySelectorAll("#nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
}


document.getElementById("whatsapp-form").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  let whatsappNumber = "2348029308898"; // ← Replace with your WhatsApp number (use country code, no + or spaces)

  let url = `https://wa.me/${whatsappNumber}?text=
  Name: ${encodeURIComponent(name)}%0A
  Email: ${encodeURIComponent(email)}%0A
  Message: ${encodeURIComponent(message)}`;

  window.open(url, "_blank"); // Opens WhatsApp in new tab
});
