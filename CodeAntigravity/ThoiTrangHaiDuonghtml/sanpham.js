// ==============================================
// SANPHAM.JS - HD Fashion Product Page Script
// ==============================================

// DOM Elements - Khai báo các biến DOM element
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

const cartButton = document.getElementById('cart-button');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartButton = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartSummary = document.getElementById('cart-summary');
const cartCount = document.getElementById('cart-count');

let cart = [];

// ===== HELPER FUNCTIONS =====

// Hàm trợ giúp định dạng giá (ex 1000000 ---> 1.000.000đ)
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Lưu giỏ hàng vào localStorage
function saveCart() {
    localStorage.setItem('hd_fashion_cart', JSON.stringify(cart));
}

// ===== CART FUNCTIONS =====

// Cập nhật giỏ hàng (chức năng chính để hiển thị sản phẩm bên trong giỏ hàng)
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = totalItems;
    }
    
    if (cart.length === 0) {
        if (emptyCartMessage) emptyCartMessage.classList.remove('hidden');
        if (cartSummary) cartSummary.classList.add('hidden');
        if (cartItemsContainer) cartItemsContainer.innerHTML = '';
    } else {
        if (emptyCartMessage) emptyCartMessage.classList.add('hidden');
        if (cartSummary) cartSummary.classList.remove('hidden');
        
        let itemsHTML = '';
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            itemsHTML += `
                <div class="cart-item flex justify-between items-start mb-4 pb-4 border-b border-gray-200" data-id="${item.id}">
                    <div class="flex">
                        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded mr-4">
                        <div>
                            <h4 class="font-medium">${item.name}</h4>
                            <p class="text-rose-600 font-medium">${formatPrice(item.price)}đ</p>
                            <div class="flex items-center mt-1">
                                <button class="quantity-decrease text-gray-500 hover:text-rose-600 px-2 py-1">
                                    <i class="fas fa-minus text-xs"></i>
                                </button>
                                <span class="quantity mx-2 w-8 text-center">${item.quantity}</span>
                                <button class="quantity-increase text-gray-500 hover:text-rose-600 px-2 py-1">
                                    <i class="fas fa-plus text-xs"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                    <button class="cart-item-remove text-gray-400 hover:text-gray-600">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
        });
        
        if (cartItemsContainer) cartItemsContainer.innerHTML = itemsHTML;
        
        // Cập nhật tổng phụ và tổng trong thanh bên
        if (document.getElementById('subtotal')) document.getElementById('subtotal').textContent = formatPrice(subtotal) + 'đ';
        if (document.getElementById('total')) document.getElementById('total').textContent = formatPrice(subtotal) + 'đ'; 
        
        // Event listeners cho nút tăng, giảm, xóa sản phẩm
        document.querySelectorAll('.quantity-increase').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                const itemId = itemElement.getAttribute('data-id');
                const item = cart.find(item => item.id === itemId);
                if (item) {
                    item.quantity += 1;
                    updateCart();
                    saveCart();
                }
            });
        });
        
        document.querySelectorAll('.quantity-decrease').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                const itemId = itemElement.getAttribute('data-id');
                const item = cart.find(item => item.id === itemId);
                
                if (item) {
                    if (item.quantity > 1) {
                        item.quantity -= 1;
                        updateCart();
                        saveCart();
                    } else {
                        removeFromCart(itemId);
                    }
                }
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                const itemId = itemElement.getAttribute('data-id');
                removeFromCart(itemId);
            });
        });
    }
}

// Xóa sản phẩm khỏi giỏ hàng
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    saveCart();
}

// ===== SEARCH AND FILTER FUNCTIONALITY =====

// Function to auto-categorize products based on their name
function autoDetectProductAttributes() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        // Skip if already has data attributes
        if (card.getAttribute('data-initialized')) return;
        
        const nameElement = card.querySelector('h3');
        const priceElement = card.querySelector('.text-rose-600.font-bold');
        
        if (!nameElement || !priceElement) return;
        
        const productName = nameElement.textContent.trim();
        const priceText = priceElement.textContent.replace(/[^\d]/g, '');
        const price = parseInt(priceText);
        
        // Set name and price
        card.setAttribute('data-name', productName);
        card.setAttribute('data-price', price);
        
        // Auto-detect category based on product name
        const nameLower = productName.toLowerCase();
        let category = 'khac';
        
        if (nameLower.includes('áo') || nameLower.includes('hoodie') || nameLower.includes('sơ mi') || nameLower.includes('khoác') || nameLower.includes('len')) {
            category = 'ao';
        } else if (nameLower.includes('quần') || nameLower.includes('short')) {
            category = 'quan';
        } else if (nameLower.includes('giày') || nameLower.includes('sneaker')) {
            category = 'giay';
        } else if (nameLower.includes('váy')) {
            category = 'vay';
        } else if (nameLower.includes('túi') || nameLower.includes('mũ') || nameLower.includes('balo') || nameLower.includes('ví') || nameLower.includes('thắt lưng')) {
            category = 'phukien';
        } else if (nameLower.includes('set') || nameLower.includes('bộ đồ')) {
            category = 'bodobo';
        }
        
        card.setAttribute('data-category', category);
        
        // Auto-detect gender based on product name
        let gender = 'unisex';
        if (nameLower.includes('nam') && !nameLower.includes('nữ')) {
            gender = 'nam';
        } else if (nameLower.includes('nữ') || nameLower.includes('váy')) {
            gender = 'nu';
        }
        
        card.setAttribute('data-gender', gender);
        card.setAttribute('data-initialized', 'true');
    });
}

// Filter and search function
function applyFilters() {
    const searchInput = document.getElementById('search-input');
    const filterCategory = document.getElementById('filter-category');
    const filterGender = document.getElementById('filter-gender');
    const filterPrice = document.getElementById('filter-price');
    const sortBy = document.getElementById('sort-by');
    
    if (!searchInput || !filterCategory || !filterGender || !filterPrice) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = filterCategory.value;
    const selectedGender = filterGender.value;
    const selectedPriceRange = filterPrice.value;
    const selectedSort = sortBy.value;
    
    const productCards = Array.from(document.querySelectorAll('.product-card'));
    let visibleCount = 0;
    
    // Filter products
    productCards.forEach(card => {
        const name = (card.getAttribute('data-name') || '').toLowerCase();
        const price = parseInt(card.getAttribute('data-price') || '0');
        const category = card.getAttribute('data-category') || '';
        const gender = card.getAttribute('data-gender') || '';
        
        let isVisible = true;
        
        // Search by name
        if (searchTerm && !name.includes(searchTerm)) {
            isVisible = false;
        }
        
        // Filter by category
        if (selectedCategory !== 'all' && category !== selectedCategory) {
            isVisible = false;
        }
        
        // Filter by gender
        if (selectedGender !== 'all' && gender !== selectedGender && gender !== 'unisex') {
            isVisible = false;
        }
        
        // Filter by price range
        if (selectedPriceRange !== 'all') {
            const [min, max] = selectedPriceRange.split('-').map(Number);
            if (price < min || price > max) {
                isVisible = false;
            }
        }
        
        if (isVisible) {
            card.style.display = '';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Get visible products for sorting
    const visibleProducts = productCards.filter(card => card.style.display !== 'none');
    
    // Sort products
    if (selectedSort !== 'latest') {
        visibleProducts.sort((a, b) => {
            const priceA = parseInt(a.getAttribute('data-price') || '0');
            const priceB = parseInt(b.getAttribute('data-price') || '0');
            const nameA = (a.getAttribute('data-name') || '').toLowerCase();
            const nameB = (b.getAttribute('data-name') || '').toLowerCase();
            
            switch (selectedSort) {
                case 'price-asc':
                    return priceA - priceB;
                case 'price-desc':
                    return priceB - priceA;
                case 'name-asc':
                    return nameA.localeCompare(nameB);
                default:
                    return 0;
            }
        });
        
        // Re-append sorted products to maintain order
        const container = document.querySelector('.grid');
        if (container) {
            visibleProducts.forEach(product => {
                container.appendChild(product);
            });
        }
    }
    
    // Update result count
    const productCount = document.getElementById('product-count');
    const noResults = document.getElementById('no-results');
    const productGrid = document.querySelector('.grid');
    
    if (productCount) {
        productCount.textContent = visibleCount;
    }
    
    if (noResults && productGrid) {
        if (visibleCount === 0) {
            noResults.classList.remove('hidden');
            productGrid.style.display = 'none';
        } else {
            noResults.classList.add('hidden');
            productGrid.style.display = 'grid';
        }
    }
    
    // Show/hide clear search button
    const clearButton = document.getElementById('clear-search');
    if (clearButton) {
        if (searchTerm) {
            clearButton.classList.remove('hidden');
        } else {
            clearButton.classList.add('hidden');
        }
    }
}

// Reset all filters
function resetFilters() {
    const searchInput = document.getElementById('search-input');
    const filterCategory = document.getElementById('filter-category');
    const filterGender = document.getElementById('filter-gender');
    const filterPrice = document.getElementById('filter-price');
    const sortBy = document.getElementById('sort-by');
    
    if (searchInput) searchInput.value = '';
    if (filterCategory) filterCategory.value = 'all';
    if (filterGender) filterGender.value = 'all';
    if (filterPrice) filterPrice.value = 'all';
    if (sortBy) sortBy.value = 'latest';
    
    applyFilters();
}

// ===== INITIALIZATION =====

// Main execution block when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle listeners
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Load cart from localStorage and update UI on page load
    const storedCart = localStorage.getItem('hd_fashion_cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
        updateCart();
    }

    // Open/close cart sidebar listeners
    if (cartButton && cartSidebar) {
        cartButton.addEventListener('click', () => {
            cartSidebar.classList.remove('translate-x-full');
            updateCart(); // Update content when opening in case it changed on another page
        });
    }

    if (closeCartButton && cartSidebar) {
        closeCartButton.addEventListener('click', () => {
            cartSidebar.classList.add('translate-x-full');
        });
    }

    // Add to cart buttons listeners (on product cards)
    const allAddToCartButtons = document.querySelectorAll('.add-to-cart');
    allAddToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const id = button.getAttribute('data-id');
            const name = button.getAttribute('data-name');
            const price = parseInt(button.getAttribute('data-price'));
            const image = button.getAttribute('data-image');
            
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id,
                    name,
                    price,
                    image,
                    quantity: 1
                });
            }
            
            updateCart();
            saveCart();
            
            // Open cart sidebar automatically when an item is added
            if (cartSidebar) {
                cartSidebar.classList.remove('translate-x-full');
            }
        });
    });
    
    // === SEARCH AND FILTER EVENT LISTENERS ===
    // Initialize auto-detection of product attributes
    autoDetectProductAttributes();
    
    // Initialize filters (show all products by default)
    applyFilters();
    
    // Search input listener
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }
    
    // Clear search button
    const clearSearchBtn = document.getElementById('clear-search');
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', () => {
            if (searchInput) searchInput.value = '';
            applyFilters();
        });
    }
    
    // Filter dropdown listeners
    const filterCategory = document.getElementById('filter-category');
    const filterGender = document.getElementById('filter-gender');
    const filterPrice = document.getElementById('filter-price');
    const sortBy = document.getElementById('sort-by');
    
    if (filterCategory) filterCategory.addEventListener('change', applyFilters);
    if (filterGender) filterGender.addEventListener('change', applyFilters);
    if (filterPrice) filterPrice.addEventListener('change', applyFilters);
    if (sortBy) sortBy.addEventListener('change', applyFilters);
    
    // Reset filters button
    const resetBtn = document.getElementById('reset-filters');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
    
    // Checkout button - Event Delegation
    if (cartSummary) { 
        cartSummary.addEventListener('click', (event) => {
            const clickedCheckoutButton = event.target.closest('#checkout-button'); 
            
            if (clickedCheckoutButton) {
                window.location.href = 'checkout.html';
            }
        });
    }
});
