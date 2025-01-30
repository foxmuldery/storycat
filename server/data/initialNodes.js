const initialNodes = [
  {
    nodeId: 'chapter1',
    title: '序章：昏迷苏醒',
    content: '你在昏暗杂乱的事务所中醒来，头疼欲裂。狗狗助手焦急地看着你...',
    type: 'character',
    promptTemplate: '请根据以下角色描写给出建议：{{userInput}}',
    nextNode: 'chapter2'
  },
  {
    nodeId: 'chapter2',
    title: '第一章：初探线索',
    content: '在事务所的角落，你发现了一张神秘的纸条...',
    type: 'plot',
    promptTemplate: '请对以下情节发展提供建议：{{userInput}}',
    nextNode: 'chapter3'
  }
];

module.exports = initialNodes;