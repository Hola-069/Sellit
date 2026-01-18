        document.addEventListener('DOMContentLoaded', function() {
            const resetButton = document.getElementById('reset-btn');
            const backToLoginLink = document.querySelector('.back-to-login a');
            
            // Reset password form submission
            resetButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                const email = document.getElementById('email').value.trim();
                
                if (!email) {
                    alert('Please enter your email address.');
                    return;
                }
                
                // Email validation
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(email)) {
                    alert('Please enter a valid email address.');
                    return;
                }
                
                // In a real application, you would send a reset request to your server
                // For demo purposes, we'll show a success message
                alert(`Password reset link sent to ${email}!\n\nPlease check your inbox and spam folder.`);
                
                // Reset form
                document.getElementById('email').value = '';
            });
            
            // Back to login link
            backToLoginLink.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Redirecting to login page...');
                // In a real app, you would redirect to the login page
            });
        });
  