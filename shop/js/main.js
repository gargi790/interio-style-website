console.log("main.js loaded ✅");

function addToCart(button) {
  const product = button.closest('.card');
  const name = product.querySelector('.card-title').innerText;
  const price = product.querySelector('.card-text').innerText.replace(/[^\d]/g, '');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  let existing = cart.find(item => item.name === name);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${name} added to cart!`);
}
/*search bar*/
function searchProducts(event) {
    event.preventDefault();
    let query = document.getElementById("searchInput").value.toLowerCase().trim();
    let products = document.querySelectorAll(".product");

    products.forEach(product => {
        let name = product.querySelector(".card-title").innerText.toLowerCase();
        if (name.includes(query)) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }
    });
}
