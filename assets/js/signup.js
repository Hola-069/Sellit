        document.addEventListener('DOMContentLoaded', function() {
            const signupButton = document.getElementById('signup-btn');
            const loginLink = document.querySelector('.login-link a');
            
            // Form submission handler
            signupButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get form values
                const businessName = document.getElementById('business-name').value.trim();
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                const confirmPassword = document.getElementById('confirm-password').value;
                const termsChecked = document.getElementById('terms').checked;
                
                // Validate fields
                if (!businessName || !email || !password || !confirmPassword) {
                    alert('Please fill in all required fields.');
                    return;
                }
                
                if (!termsChecked) {
                    alert('You must agree to the Terms of Service and Privacy Policy to create an account.');
                    return;
                }
                
                if (password !== confirmPassword) {
                    alert('Passwords do not match. Please try again.');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                // Password strength check (at least 8 characters)
                if (password.length < 8) {
                    alert('Password must be at least 8 characters long.');
                    return;
                }
                
                // Success message
                alert('Seller account created successfully! You will receive a confirmation email shortly.');
                
                // In a real application, you would submit the form data to your server here
                // For demo purposes, we'll just reset the form
                document.getElementById('business-name').value = '';
                document.getElementById('email').value = '';
                document.getElementById('password').value = '';
                document.getElementById('confirm-password').value = '';
                document.getElementById('terms').checked = false;
            });
const container = document.querySelector('.account-type-buttons');
const radios = document.querySelectorAll('.account-type-input');

        radios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.checked) {
                    // You can add custom logic here, e.g., load content based on type
                    console.log(`Selected: ${radio.value}`);
                }
            });