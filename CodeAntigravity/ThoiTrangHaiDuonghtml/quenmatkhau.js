// ==============================================
// QUENMATKHAU.JS - HD Fashion Forgot Password Page
// ==============================================

// Chức năng trợ giúp định dạng giá
function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Khối thực thi chính khi DOM được tải đầy đủ
document.addEventListener('DOMContentLoaded', () => {
    // Trình nghe chuyển đổi menu di động (kiểm tra an toàn)
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // --- Logic dành riêng cho form ĐĂNG KÝ (register) ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Ngăn chặn form submit mặc định

            const fullname = document.getElementById('fullname').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm_password').value;
            const agreeTerms = document.getElementById('agree_terms').checked;

            // Xác thực cơ bản phía máy khách
            if (!fullname || !email || !password || !confirmPassword) {
                alert("Vui lòng điền đầy đủ tất cả các trường thông tin.");
                return;
            }

            if (password !== confirmPassword) {
                alert("Mật khẩu và xác nhận mật khẩu không khớp. Vui lòng thử lại.");
                return;
            }

            if (password.length < 6) {
                alert("Mật khẩu phải có ít nhất 6 ký tự.");
                return;
            }

            if (!agreeTerms) {
                alert("Bạn phải đồng ý với Điều khoản dịch vụ để đăng ký.");
                return;
            }

            // Vì đây là frontend thuần túy, chúng ta chỉ hiển thị alert và chuyển hướng
            // Hiển thị thông báo xác nhận khi đăng ký thành công chỉ là mô phỏng vì là frontend
            alert(`Đăng ký thành công! Chào mừng ${fullname}. Vui lòng đăng nhập để bắt đầu mua sắm.`);
            window.location.href = "login.html";
        });
    }
    // --- Kết thúc Logic dành riêng cho form ĐĂNG KÝ ---

    // ---------- CÁC CHỨC NĂNG GIỎ HÀNG SIDEBAR CẦN THIẾT NẾU BẠN MUỐN NÓ HOẠT ĐỘNG ----------
    // (Bạn có thể bỏ qua phần này nếu không muốn giỏ hàng sidebar trên trang đăng ký)
});
