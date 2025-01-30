const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);

// 测试受保护的路由
router.get('/profile', protect, (req, res) => {
  res.json({ user: req.user });
});

module.exports = router;