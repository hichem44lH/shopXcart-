// Wait for the DOM to load
document.addEventListener('DOMContentLoaded', () => {
  
  // Function to calculate and update total price
  const updateTotal = () => {
    let total = 0;
    
    // Get all product cards
    document.querySelectorAll('.card').forEach(card => {
      // Extract price (remove $ and convert to number)
      const priceText = card.querySelector('.unit-price').textContent;
      const price = parseFloat(priceText.replace('$', '').trim());
      
      // Get quantity
      const quantity = parseInt(card.querySelector('.quantity').textContent);
      
      // Add to total
      total += price * quantity;
    });
    
    // Update total display
    document.querySelector('.total').textContent = total.toFixed(2) + ' $';
  };

  // Event delegation for all product interactions
  document.querySelector('.list-products').addEventListener('click', e => {
    const target = e.target;

    // PLUS button - increase quantity
    if (target.classList.contains('fa-plus-circle')) {
      const quantitySpan = target.closest('.card-body').querySelector('.quantity');
      let quantity = parseInt(quantitySpan.textContent);
      quantity++;
      quantitySpan.textContent = quantity;
      updateTotal();
    }

    // MINUS button - decrease quantity (minimum 0)
    if (target.classList.contains('fa-minus-circle')) {
      const quantitySpan = target.closest('.card-body').querySelector('.quantity');
      let quantity = parseInt(quantitySpan.textContent);
      if (quantity > 0) {
        quantity--;
        quantitySpan.textContent = quantity;
        updateTotal();
      }
    }

    // TRASH button - remove entire product
    if (target.classList.contains('fa-trash-alt')) {
      const card = target.closest('.card-body');
      card.remove();
      updateTotal();
    }

    // HEART button - toggle like/favorite
    if (target.classList.contains('fa-heart')) {
      if (target.style.color === 'red') {
        target.style.color = 'black';
      } else {
        target.style.color = 'red';
      }
    }
  });

  // Calculate initial total on page load
  updateTotal();
});