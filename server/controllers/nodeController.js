const StoryNode = require('../models/StoryNode');

const createNode = async (req, res) => {
  try {
    const node = await StoryNode.create(req.body);
    res.status(201).json({
      success: true,
      data: node
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '创建节点失败'
    });
  }
};

const updateNode = async (req, res) => {
  try {
    const node = await StoryNode.findOneAndUpdate(
      { nodeId: req.params.nodeId },
      req.body,
      { new: true }
    );
    
    if (!node) {
      return res.status(404).json({
        success: false,
        message: '节点不存在'
      });
    }

    res.json({
      success: true,
      data: node
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '更新节点失败'
    });
  }
};

const getNodes = async (req, res) => {
  try {
    const nodes = await StoryNode.find();
    res.json({
      success: true,
      data: nodes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '获取节点列表失败'
    });
  }
};

module.exports = {
  createNode,
  updateNode,
  getNodes
};