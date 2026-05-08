document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const signInBtn = document.querySelector('.sign-in-btn');

    loginForm.addEventListener('submit', function(e) {
        // Prevent the page from refreshing
        e.preventDefault();

        // Change button text to show loading state
        const originalText = signInBtn.textContent;
        signInBtn.textContent = 'Signing In...';
        signInBtn.style.opacity = '0.8';
        signInBtn.style.cursor = 'wait';

        // Simulate a network request (e.g., checking credentials)
        setTimeout(() => {
            // Revert button state
            signInBtn.textContent = originalText;
            signInBtn.style.opacity = '1';
            signInBtn.style.cursor = 'pointer';
            
            // Show a success alert (replace this with actual redirect logic later)
            alert('Successfully logged into Webee!');
            
            // Redirect to home page (optional)
            // window.location.href = 'index.html';
        }, 1500);
    });
});