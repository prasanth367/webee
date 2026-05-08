document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('cart-items-list');
    const totalDisplay = document.getElementById('grand-total');
    let cart = JSON.parse(localStorage.getItem('webee_cart')) || [];

    const render = () => {
        if (cart.length === 0) {
            list.innerHTML = "<p>Your cart is empty.</p>";
            return;
        }

        list.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" width="50">
                <span>${item.name}</span>
                <span>${item.price}</span>
            </div>
        `).join('');
        
        const total = cart.reduce((sum, item) => sum + parseFloat(item.price.replace('$', '')), 0);
        totalDisplay.textContent = `$${total.toFixed(2)}`;
    };

    document.getElementById('checkout-btn').addEventListener('click', async () => {
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items: cart })
            });

            if (response.ok) {
                alert("Payment Successful!");
                localStorage.removeItem('webee_cart');
                window.location.href = 'index.html';
            } else {
                alert("Server error. Please try again.");
            }
        } catch (err) {
            alert("Connection failed. Check if your server is running.");
        }
    });

    render();
});