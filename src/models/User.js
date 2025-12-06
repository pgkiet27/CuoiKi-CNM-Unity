const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true, // Không được trùng tên
    },
    password: {
        type: String,
        required: true,
    },
    // Các chỉ số game (để lưu bảng xếp hạng sau này)
    gold: {
        type: Number,
        default: 0,
    },
    kills: {
        type: Number,
        default: 0,
    },
    deaths: {
        type: Number,
        default: 0,
    }
}, {
    timestamps: true // Tự động lưu thời gian tạo và cập nhật
});

module.exports = mongoose.model('User', userSchema);