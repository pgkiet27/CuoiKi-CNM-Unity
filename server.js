require('dotenv').config(); // Đọc file .env đầu tiên
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');
const scoreRoutes = require('./src/routes/scoreRoutes');

// 1. Kết nối Database
connectDB();

const app = express();

// 2. Middleware (Bộ lọc)
app.use(cors()); // Cho phép gọi từ bên ngoài
app.use(express.json()); // Cho phép đọc dữ liệu JSON gửi lên từ Unity

// 3. Route kiểm tra (Test Route)
app.get('/', (req, res) => {
    res.send('Data Heist API is running...');
});

// Định tuyến
app.use('/api/auth', authRoutes);
app.use('/api/score', scoreRoutes);

// 4. Khởi động Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});