const express = require('express');
const router = express.Router();
const { updateUserStats, getLeaderboard } = require('../controllers/scoreController');
const { protect } = require('../middleware/authMiddleware');

// Áp dụng 'protect' vào route update
// Nghĩa là: Phải qua cửa 'protect' thành công mới được vào 'updateUserStats'
router.post('/update', protect, updateUserStats);
router.get('/leaderboard', getLeaderboard);

module.exports = router;