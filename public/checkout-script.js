document.addEventListener('DOMContentLoaded', () => {
    const paymentForm = document.getElementById('payment-form');
    const payBtn = document.getElementById('pay-btn');

    // Auto-format card number to add spaces (0000 0000 0000 0000)
    const cardInput = document.getElementById('cardNumber');
    cardInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, ''); 
        value = value.replace(/(.{4})/g, '$1 ').trim(); 
        e.target.value = value;
    });

    // Auto-format Expiry Date to add slash (MM/YY)
    const expInput = document.getElementById('expDate');
    expInput.addEventListener('input', function (e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });

    // Handle form submission
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent page reload

        const userEmail = document.getElementById('email').value;

        // Visual feedback: Processing state
        const originalText = payBtn.textContent;
        payBtn.textContent = 'Processing Payment...';
        payBtn.disabled = true;

        // --- THE FIX: REAL NETWORK REQUEST TO YOUR RENDER SERVER ---
        fetch('/api/checkout', {
            method: 'POST', // We are "posting" data to the server
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: userEmail,
                message: "New order from checkout page!"
            })
        })
        .then(response => {
            // Once the server replies, show the success message
            alert(`Payment Successful! \n\nThank you for your purchase. Your template download links have been sent to ${userEmail}.`);
            window.location.href = 'index.html';
        })
        .catch(error => {
            // If the server is asleep or broken, show an error
            console.error('Connection Error:', error);
            alert('There was a problem connecting to the server. Please try again.');
            payBtn.textContent = originalText;
            payBtn.disabled = false;
        });
    });
});