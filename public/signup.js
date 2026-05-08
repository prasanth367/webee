document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const createBtn = document.querySelector('.create-btn');

    signupForm.addEventListener('submit', function(e) {
        // Prevent the page from immediately refreshing
        e.preventDefault();

        // Change button text to show a processing state
        const originalText = createBtn.textContent;
        createBtn.textContent = 'Creating Account...';
        createBtn.style.opacity = '0.8';
        createBtn.style.cursor = 'wait';

        // Simulate a network request (e.g., sending data to a database)
        setTimeout(() => {
            // Revert button state
            createBtn.textContent = originalText;
            createBtn.style.opacity = '1';
            createBtn.style.cursor = 'pointer';
            
            // Show a success alert
            alert('Account created successfully! Welcome to Webee.');
            
            // Redirect the user to the login page so they can sign in
            window.location.href = 'login.html';
        }, 1500);
    });
});