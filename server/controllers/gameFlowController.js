const User = require('../models/User');
const Progress = require('../models/Progress');
const StoryNode = require('../models/StoryNode');

const startGame = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    user.currentNode = 'chapter1';
    await user.save();

    const firstNode = await StoryNode.findOne({ nodeId: 'chapter1' });
    res.json({
      success: true,
      data: firstNode
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '开始游戏失败'
    });
  }
};

const nextNode = async (req, res) => {
  try {
    const { currentNodeId } = req.body;
    const currentNode = await StoryNode.findOne({ nodeId: currentNodeId });
    
    if (!currentNode.nextNode) {
      return res.json({
        success: true,
        completed: true,
        message: '恭喜完成所有章节！'
      });
    }

    const nextNode = await StoryNode.findOne({ nodeId: currentNode.nextNode });
    const user = await User.findById(req.user.id);
    user.currentNode = nextNode.nodeId;
    await user.save();

    res.json({
      success: true,
      data: nextNode
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取下一节点失败'
    });
  }
};

module.exports = {
  startGame,
  nextNode
};