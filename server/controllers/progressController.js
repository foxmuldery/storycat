const Progress = require('../models/Progress');

// 保存进度
const saveProgress = async (req, res) => {
  try {
    const { nodeId, userInput, aiResponse } = req.body;
    const userId = req.user.id;

    // 检查是否已有进度
    let progress = await Progress.findOne({ userId, nodeId });
    
    if (progress) {
      // 更新现有进度
      progress.userInput = userInput;
      progress.aiResponse = aiResponse;
      progress.completed = true;
      await progress.save();
    } else {
      // 创建新进度
      progress = await Progress.create({
        userId,
        nodeId,
        userInput,
        aiResponse,
        completed: true
      });
    }

    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '保存进度失败'
    });
  }
};

const loadProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const progress = await Progress.find({ userId })
      .sort({ createdAt: -1 })
      .populate('nodeId');

    res.json({
      success: true,
      data: progress
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '加载进度失败'
    });
  }
};

module.exports = {
  saveProgress,
  loadProgress
};