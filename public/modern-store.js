document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileBtn.addEventListener('click', () => {
        if (mobileMenu.style.display === 'flex') {
            mobileMenu.style.display = 'none';
        } else {
            mobileMenu.style.display = 'flex';
        }
    });

    // 2. Quick Add to Cart Functionality
    const quickAddButtons = document.querySelectorAll('.quick-add');
    const cartCountDisplay = document.getElementById('store-cart-count');
    let cartCount = 0;

    quickAddButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Increment cart
            cartCount++;
            cartCountDisplay.textContent = cartCount;

            // Visual feedback on the button
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.background = '#111';
            this.style.color = '#fff';

            // Reset button text after 1.5 seconds
            setTimeout(() => {
                this.textContent = originalText;
                this.style.background = 'rgba(255, 255, 255, 0.9)';
                this.style.color = '#111';
            }, 1500);
        });
    });
});