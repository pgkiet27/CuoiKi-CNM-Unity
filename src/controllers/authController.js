const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Hàm tạo Token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret_key_tam_thoi', {
        expiresIn: '30d', // Token sống trong 30 ngày
    });
};

// @desc    Đăng ký người chơi mới
// @route   POST /api/auth/register
const registerUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        // 1. Kiểm tra xem tên đã tồn tại chưa
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ message: 'Tên người dùng đã tồn tại' });
        }

        // 2. Mã hóa mật khẩu (Salt + Hash)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 3. Tạo user mới
        const user = await User.create({
            username,
            password: hashedPassword,
            gold: 1000, // Tặng tiền khởi nghiệp
        });

        // 4. Trả về kết quả
        if (user) {
            res.status(201).json({
                _id: user.id,
                username: user.username,
                gold: user.gold,
                token: generateToken(user._id), // Cấp token ngay khi đăng ký
            });
        } else {
            res.status(400).json({ message: 'Dữ liệu không hợp lệ' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Đăng nhập
// @route   POST /api/auth/login
const loginUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        // 1. Tìm user theo tên
        const user = await User.findOne({ username });

        // 2. So sánh mật khẩu nhập vào với mật khẩu mã hóa trong DB
        if (user && (await bcrypt.compare(password, user.password))) {
            res.json({
                _id: user.id,
                username: user.username,
                gold: user.gold,
                kills: user.kills,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({ message: 'Sai tên đăng nhập hoặc mật khẩu' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { registerUser, loginUser };