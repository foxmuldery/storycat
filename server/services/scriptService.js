const Progress = require('../models/Progress');
const { generateAIResponse } = require('./aiService');

const generateScript = async (userId) => {
  try {
    // 获取所有进度
    const progress = await Progress.find({ userId })
      .sort('createdAt')
      .populate('nodeId');

    // 整合所有内容
    const scriptContent = progress.map(p => ({
      title: p.nodeId.title,
      userContent: p.userInput,
      aiResponse: p.aiResponse
    }));

    // 调用AI进行最终润色
    const finalScript = await generateAIResponse(
      '请将以下剧本片段整合为一个完整的故事：',
      JSON.stringify(scriptContent)
    );

    return finalScript;
  } catch (error) {
    throw new Error('生成剧本失败');
  }
};

module.exports = { generateScript };