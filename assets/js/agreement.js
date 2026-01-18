        document.addEventListener('DOMContentLoaded', function() {
            const acceptBtn = document.querySelector('.btn-accept');
            const declineBtn = document.querySelector('.btn-decline');
            const loginBtn = document.querySelector('.btn-login');
            const signinBtn = document.querySelector('.btn-signin');
            
            // Accept terms button
            acceptBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Thank you for accepting our Terms and Agreement!\n\nYou may now proceed with registration.');
                // In a real app, this would set a cookie or flag and redirect to registration
            });
            
            // Decline terms button
            declineBtn.addEventListener('click', function(e) {
                e.preventDefault();
                if(confirm('Are you sure you want to decline our Terms and Agreement?\n\nYou will not be able to use SellIt Nigeria without accepting these terms.')) {
                    alert('You have declined our Terms and Agreement.\n\nRedirecting to homepage...');
                    // In a real app, this would redirect to homepage
                }
            });
            
            // Login button
            loginBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Redirecting to Login page...');
                // In a real app, this would redirect to login page
            });
            
            // Sign In button
            signinBtn.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Redirecting to Sign In page...');
                // In a real app, this would redirect to sign in page
            });
        });