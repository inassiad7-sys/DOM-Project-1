document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const quantity = card.querySelector(".quantity");
    const trashBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart"); 

    // Bouton +
    plusBtn.addEventListener("click", () => {
      quantity.innerText = parseInt(quantity.innerText) + 1;
      updateTotal();
    });

    // Bouton -
    minusBtn.addEventListener("click", () => {
      if (parseInt(quantity.innerText) > 0) {
        quantity.innerText = parseInt(quantity.innerText) - 1;
        updateTotal();
      }
    });

    // Bouton poubelle 
    trashBtn.addEventListener("click", () => {
      quantity.innerText = 0; 
      updateTotal();           
    });

    // Bouton  (like)
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("liked"); 
      // we define already "liked" in the file style.css
    });
  });
});

function updateTotal() {
  let total = 0;
  const cards = document.querySelectorAll(".card");

  cards.forEach((card) => {
    const quantity = parseInt(card.querySelector(".quantity").innerText);
    const price = parseInt(card.querySelector(".unit-price").innerText);

    total =total+ quantity * price;
  });

  document.querySelector(".total").innerText = total + " $";
}
