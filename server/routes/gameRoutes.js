const express = require('express');
const router = express.Router();

// 获取当前节点信息
router.get('/node/:nodeId', async (req, res) => {
  // TODO: 实现节点获取逻辑
});

// 提交用户输入
router.post('/submit', async (req, res) => {
  // TODO: 实现提交处理逻辑
});

module.exports = router;