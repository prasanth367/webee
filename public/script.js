document.addEventListener('DOMContentLoaded', () => {
    const cartCount = document.getElementById('cart-count');
    let cart = JSON.parse(localStorage.getItem('webee_cart')) || [];
    
    const updateCount = () => {
        if(cartCount) cartCount.textContent = `(${cart.length})`;
    };
    updateCount();

    document.querySelectorAll('.add-cart-btn').forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.template-card');
            const product = {
                id: Date.now(),
                name: card.querySelector('h3').textContent,
                price: card.querySelector('.price').textContent,
                image: card.querySelector('img').src
            };

            cart.push(product);
            localStorage.setItem('webee_cart', JSON.stringify(cart));
            updateCount();

            button.textContent = "Added!";
            setTimeout(() => { button.textContent = "Add to Cart"; }, 1500);
        });
    });
});