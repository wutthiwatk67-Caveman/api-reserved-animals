const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); // อนุญาตให้ App อื่นเรียกใช้ API ได้
app.use(express.json()); // ให้ API รับส่งข้อมูลเป็น JSON

// Routes
const animalsRouter = require('./routes/animals');
app.use('/api/animals', animalsRouter);

// Root Route (เวลาเข้าหน้าเว็บหลักของ Vercel จะได้ไม่ขึ้น Error)
app.get('/', (req, res) => {
    res.json({ message: 'Welcome to Reserved Animals API' });
});

// Start Server (สำหรับรันเทสต์ในเครื่องตัวเอง)
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

// Export สำหรับ Vercel
module.exports = app;