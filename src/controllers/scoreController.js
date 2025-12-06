const User = require('../models/User');

// @desc    Cập nhật chỉ số sau trận đấu (Cộng dồn)
// @route   POST /api/score/update
const updateUserStats = async (req, res) => {
    const { goldEarned, killsEarned, deathsEarned } = req.body;

    // BẢO MẬT HƠN: Lấy ID từ Token (req.user) thay vì req.body.userId
    const userId = req.user._id;

    try {
        // Dùng findByIdAndUpdate kết hợp với $inc (Increment)
        // $inc: { gold: 100 } nghĩa là lấy gold cũ + 100
        // $inc: { gold: -500 } nghĩa là lấy gold cũ - 500
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {
                $inc: {
                    gold: goldEarned || 0,
                    kills: killsEarned || 0,
                    deaths: deathsEarned || 0
                }
            },
            { new: true } // Trả về dữ liệu mới nhất sau khi update
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            username: updatedUser.username,
            gold: updatedUser.gold,
            kills: updatedUser.kills,
            deaths: updatedUser.deaths
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Lấy bảng xếp hạng (Top 10 theo Kills)
// @route   GET /api/score/leaderboard
const getLeaderboard = async (req, res) => {
    try {
        // Tìm tất cả user, sắp xếp kills giảm dần (-1), lấy 10 người
        // .select('username kills deaths') nghĩa là chỉ lấy 3 trường này thôi, giấu mật khẩu đi
        const leaderboard = await User.find({})
            .sort({ kills: -1 }) 
            .limit(10)
            .select('username kills deaths gold');

        res.json(leaderboard);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { updateUserStats, getLeaderboard };