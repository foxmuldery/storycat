const { generateScript } = require('../services/scriptService');
const fs = require('fs').promises;
const path = require('path');

const exportScript = async (req, res) => {
  try {
    const userId = req.user.id;
    const { format } = req.query;

    // 生成剧本内容
    const scriptContent = await generateScript(userId);

    // 根据格式导出
    let fileContent = '';
    let contentType = '';
    let fileName = '';

    switch (format) {
      case 'txt':
        fileContent = scriptContent;
        contentType = 'text/plain';
        fileName = 'script.txt';
        break;
      case 'json':
        fileContent = JSON.stringify({ content: scriptContent }, null, 2);
        contentType = 'application/json';
        fileName = 'script.json';
        break;
      default:
        throw new Error('不支持的导出格式');
    }

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);
    res.send(fileContent);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '导出剧本失败'
    });
  }
};

module.exports = { exportScript };