const Save = require('../models/Save');
const Progress = require('../models/Progress');

const createSave = async (req, res) => {
  try {
    const { name } = req.body;
    const userId = req.user.id;

    // 获取当前所有进度
    const progress = await Progress.find({ userId });
    
    const save = await Save.create({
      userId,
      name,
      progress: progress.map(p => p._id),
      createdAt: new Date()
    });

    res.status(201).json({
      success: true,
      data: save
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '创建存档失败'
    });
  }
};

const loadSave = async (req, res) => {
  try {
    const { saveId } = req.params;
    const save = await Save.findById(saveId)
      .populate('progress');

    if (!save) {
      return res.status(404).json({
        success: false,
        message: '存档不存在'
      });
    }

    res.json({
      success: true,
      data: save
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '加载存档失败'
    });
  }
};

module.exports = {
  createSave,
  loadSave
};