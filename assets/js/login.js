  document.addEventListener('DOMContentLoaded', function() {
            const loginButton = document.getElementById('login-btn');
            const signupLink = document.getElementById('signup-link');
            
            // Login form submission
            loginButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value.trim();
                const password = document.getElementById('password').value;
                
                if (!email || !password) {
                    alert('Please fill in all fields.');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                // In a real application, you would validate credentials against your server
                // For demo purposes, we'll simulate a successful login
                alert('Login successful! Redirecting to your seller dashboard...');
                
                // Reset form
                document.getElementById('email').value = '';
                document.getElementById('password').value = '';
            });