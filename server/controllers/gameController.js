const StoryNode = require('../models/StoryNode');
const { generateAIResponse } = require('../services/aiService');

const getCurrentNode = async (req, res) => {
  try {
    const userId = req.user.id;
    // 获取用户当前节点
    const node = await StoryNode.findOne({ nodeId: req.user.currentNode });
    
    if (!node) {
      return res.status(404).json({
        success: false,
        message: '未找到当前剧情节点'
      });
    }

    res.json({
      success: true,
      data: node
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取剧情节点失败'
    });
  }
};

const submitResponse = async (req, res) => {
  try {
    const { nodeId, userInput } = req.body;
    const node = await StoryNode.findOne({ nodeId });

    if (!node) {
      return res.status(404).json({
        success: false,
        message: '未找到剧情节点'
      });
    }

    // 生成AI响应
    const aiResponse = await generateAIResponse(node.promptTemplate, userInput);

    res.json({
      success: true,
      data: {
        aiResponse,
        nextNode: node.nextNode
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '处理响应失败'
    });
  }
};

module.exports = {
  getCurrentNode,
  submitResponse
};