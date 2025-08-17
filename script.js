let cart = [];
let total = 0;

// Function to add items to the cart
function addToCart(productName, price) {
  cart.push({ name: productName, price: price });
  total += price;
  displayCart();
}

// Function to display cart items
function displayCart() {
  const cartItems = document.getElementById("cart-items");
  const totalElement = document.getElementById("total");

  cartItems.innerHTML = ""; // Clear old items

  cart.forEach((item, index) => {
    let li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    cartItems.appendChild(li);
  });

  totalElement.textContent = `Total: ₹${total}`;
}
