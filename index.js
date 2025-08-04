const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const deleteBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalDisplay = document.querySelector(".total");

function updateTotal() {
  const products = document.querySelectorAll(".card");
  let total = 0;
  products.forEach(product => {
    const price = parseFloat(product.querySelector(".unit-price").textContent);
    const quantity = parseInt(product.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  totalDisplay.textContent = total + " $";
}

plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    let quantity = parseInt(quantitySpan.textContent);
    if (quantity > 0) {
      quantitySpan.textContent = quantity - 1;
      updateTotal();
    }
  });
});

deleteBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".card-body");
    card.remove();
    updateTotal();
  });
});

heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("liked");
    btn.style.color = btn.classList.contains("liked") ? "red" : "black";
  });
});
