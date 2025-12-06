const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

    // Kiểm tra xem Header có gửi kèm Token dạng "Bearer abcxyz..." không
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 1. Lấy token từ header (Bỏ chữ "Bearer " đi)
            token = req.headers.authorization.split(' ')[1];

            // 2. Giải mã token để lấy ID
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // 3. Tìm user trong DB và gắn vào biến req.user (để Controller dùng sau này)
            // .select('-password') nghĩa là lấy info nhưng trừ mật khẩu ra
            req.user = await User.findById(decoded.id).select('-password');

            next(); // Cho phép đi tiếp vào Controller
        } catch (error) {
            console.error(error);
            res.status(401).json({ message: 'Token không hợp lệ, vui lòng đăng nhập lại!' });
        }
    }

    if (!token) {
        res.status(401).json({ message: 'Không tìm thấy Token, bạn chưa đăng nhập!' });
    }
};

module.exports = { protect };