document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menu-btn');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const closeLinks = document.querySelectorAll('.close-menu');

    // Toggle mobile menu
    menuBtn.addEventListener('click', () => {
        if (mobileOverlay.style.display === 'flex') {
            mobileOverlay.style.display = 'none';
            menuBtn.textContent = 'Menu';
        } else {
            mobileOverlay.style.display = 'flex';
            menuBtn.textContent = 'Close';
        }
    });

    // Close menu when a link is clicked
    closeLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileOverlay.style.display = 'none';
            menuBtn.textContent = 'Menu';
        });
    });
});