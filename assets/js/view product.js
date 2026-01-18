        document.addEventListener('DOMContentLoaded', function() {
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
            const cartBadge = document.querySelector('.nav-icon:nth-child(2) .badge');
            let cartCount = parseInt(cartBadge.textContent) || 0;
            
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-product-id');
                    const productCard = this.closest('.product-card');
                    const productName = productCard.querySelector('.product-title').textContent;
                    
                    // Update cart count
                    cartCount++;
                    cartBadge.textContent = cartCount;
                    
                    // Visual feedback
                    this.textContent = 'Added!';
                    this.style.backgroundColor = '#00a86b';
                    
                    setTimeout(() => {
                        this.textContent = 'Add to Cart';
                        this.style.backgroundColor = '';
                    }, 1500);
                    
                    console.log(`Added product ${productId} (${productName}) to cart`);
                });
            });
            
            // Wishlist functionality
            const wishlistButtons = document.querySelectorAll('.wishlist-btn');
            const wishlistBadge = document.querySelector('.nav-icon:nth-child(1) .badge');
            let wishlistCount = parseInt(wishlistBadge.textContent) || 0;
            
            wishlistButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const icon = this.querySelector('i');
                    const isLiked = icon.classList.contains('fas');
                    
                    if (isLiked) {
                        // Remove from wishlist
                        icon.classList.remove('fas');
                        icon.classList.add('far');
                        wishlistCount--;
                        this.style.backgroundColor = 'white';
                        this.style.color = 'var(--primary)';
                    } else {
                        // Add to wishlist
                        icon.classList.remove('far');
                        icon.classList.add('fas');
                        wishlistCount++;
                        this.style.backgroundColor = 'var(--primary)';
                        this.style.color = 'white';
                    }
                    
                    wishlistBadge.textContent = wishlistCount;
                    
                    const productId = this.getAttribute('data-product-id');
                    console.log(`${isLiked ? 'Removed' : 'Added'} product ${productId} to wishlist`);
                });
            });
            
            // Filter functionality
            const applyFiltersBtn = document.querySelector('.apply-filters');
            applyFiltersBtn.addEventListener('click', function() {
                alert('Filters applied! Showing products that match your criteria.');
                // In a real app, you would filter the products here
            });
            
            // Sort functionality
            const sortSelect = document.getElementById('sort-select');
            sortSelect.addEventListener('change', function() {
                alert(`Products sorted by: ${this.value}`);
                // In a real app, you would sort the products here
            });
            
            // Login/Sign In buttons
            const loginBtn = document.querySelector('.btn-login');
            const signinBtn = document.querySelector('.btn-signin');
            

        });