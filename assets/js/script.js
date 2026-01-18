        // Simple interactivity for demo purposes
        document.addEventListener('DOMContentLoaded', function() {
            // Add to cart functionality
            const addToCartButtons = document.querySelectorAll('.btn-buy');
            addToCartButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const productCard = this.closest('.product-card');
                    const productName = productCard.querySelector('.product-title').textContent;
                    
                    // Update cart badge
                    const cartBadge = document.querySelector('.nav-icon:nth-child(3) .badge');
                    let count = parseInt(cartBadge.textContent) || 0;
                    cartBadge.textContent = count + 1;
                    
                    // Visual feedback
                    this.textContent = 'Added!';
                    this.style.backgroundColor = '#4ade80';
                    
                    setTimeout(() => {
                        this.textContent = 'Add to Cart';
                        this.style.backgroundColor = '';
                    }, 1500);
                    
                    console.log(`Added ${productName} to cart`);
                });
            });
            
            // Wishlist functionality
            const wishlistButtons = document.querySelectorAll('.btn-wishlist');
            wishlistButtons.forEach(button => {
                button.addEventListener('click', function() {
                    this.classList.toggle('active');
                    if (this.classList.contains('active')) {
                        this.innerHTML = '<i class="fas fa-heart"></i>';
                        this.style.backgroundColor = 'var(--primary)';
                        this.style.color = 'white';
                    } else {
                        this.innerHTML = '<i class="far fa-heart"></i>';
                        this.style.backgroundColor = 'transparent';
                        this.style.color = 'var(--primary)';
                    }
                });
            });
        });