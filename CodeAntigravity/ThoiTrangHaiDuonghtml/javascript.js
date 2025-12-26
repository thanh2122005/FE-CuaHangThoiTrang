// Menu di động chuyển đổi
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Chức năng giỏ hàng
const cartButton = document.getElementById('cart-button');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCartButton = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const emptyCartMessage = document.getElementById('empty-cart-message');
const cartSummary = document.getElementById('cart-summary');
const cartCount = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart'); 
const checkoutButton = document.getElementById('checkout-button');

let cart = [];

// Tải giỏ hàng từ localStorage khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    const storedCart = localStorage.getItem('hd_fashion_cart');
    if (storedCart) {
        cart = JSON.parse(storedCart);
        updateCart();
    }

    // Cập nhật khu vực đăng nhập/tài khoản
    updateAuthArea();

    // Gắn lại sự kiện cho các nút "Thêm vào giỏ hàng" sau khi trang tải xong
    // Điều này quan trọng vì DOMContentLoaded đảm bảo tất cả các nút đã có sẵn
    const currentAddToCartButtons = document.querySelectorAll('.add-to-cart');
    currentAddToCartButtons.forEach(button => {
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
            
            cartSidebar.classList.remove('translate-x-full');
        });
    });
});

// Cập nhật khu vực tài khoản trong header
function updateAuthArea() {
    const authArea = document.getElementById('auth-area');
    if (!authArea) return;

    const isLoggedIn = localStorage.getItem('user_logged_in') === 'true';
    const userName = localStorage.getItem('user_name') || 'User';

    if (isLoggedIn) {
        const initial = userName.charAt(0).toUpperCase();
        authArea.innerHTML = `
            <a href="taikhoan.html" class="flex items-center space-x-2 hover:opacity-80">
                <div class="w-8 h-8 bg-rose-600 rounded-full flex items-center justify-center text-white font-bold text-sm">${initial}</div>
                <span class="font-medium text-gray-700">${userName}</span>
            </a>
        `;
    } else {
        authArea.innerHTML = `
            <a href="login.html" class="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-bg">Đăng nhập</a>
        `;
    }

    // Cập nhật mobile menu
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        const loginLink = mobileMenu.querySelector('a[href="login.html"]');
        if (loginLink) {
            if (isLoggedIn) {
                loginLink.innerHTML = '<i class="fas fa-user mr-2"></i>Tài khoản của tôi';
                loginLink.href = 'taikhoan.html';
            }
        }
    }
}

// Lưu giỏ hàng vào localStorage
function saveCart() {
    localStorage.setItem('hd_fashion_cart', JSON.stringify(cart));
}

// mở và đóng giỏ hàng
cartButton.addEventListener('click', () => {
    cartSidebar.classList.remove('translate-x-full');
});

closeCartButton.addEventListener('click', () => {
    cartSidebar.classList.add('translate-x-full');
});

// Chức năng nút thanh toán
checkoutButton.addEventListener('click', () => {
    alert('Chuyển đến trang thanh toán!'); 
window.location.href = 'checkout.html';
});

// Cập nhật giỏ hàng
function updateCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        emptyCartMessage.classList.remove('hidden');
        cartSummary.classList.add('hidden');
        cartItemsContainer.innerHTML = '';
    } else {
        emptyCartMessage.classList.add('hidden');
        cartSummary.classList.remove('hidden');
        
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
        
        cartItemsContainer.innerHTML = itemsHTML;
        
        document.getElementById('subtotal').textContent = formatPrice(subtotal) + 'đ';
        document.getElementById('total').textContent = formatPrice(subtotal) + 'đ';
        
        // Gắn lại trình lắng nghe sự kiện để thay đổi số lượng và xóa
        // vì phép gán innerHTML xóa trình lắng nghe sự kiện cũ
        document.querySelectorAll('.quantity-increase').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                const itemId = itemElement.getAttribute('data-id');
                const item = cart.find(item => item.id === itemId);
                item.quantity += 1;
                updateCart();
                saveCart();
            });
        });
        
        document.querySelectorAll('.quantity-decrease').forEach(button => {
            button.addEventListener('click', (e) => {
                const itemElement = e.target.closest('.cart-item');
                const itemId = itemElement.getAttribute('data-id');
                const item = cart.find(item => item.id === itemId);
                
                if (item.quantity > 1) {
                    item.quantity -= 1;
                    updateCart();
                    saveCart();
                } else {
                    removeFromCart(itemId);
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

// xóa sản phẩm ra khỏi giỏ hàng
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
    saveCart();
}

// Định dạng giá với dấu phân cách hàng nghìn
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}