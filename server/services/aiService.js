const { Configuration, OpenAIApi } = require('openai');
const config = require('../config/config');

const configuration = new Configuration({
  apiKey: config.openaiApiKey
});

const openai = new OpenAIApi(configuration);

const generateAIResponse = async (promptTemplate, userInput) => {
  try {
    const prompt = promptTemplate.replace('{{userInput}}', userInput);
    
    const completion = await openai.createChatCompletion({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "你是一位友善的编剧导师，正在指导新手创作剧本。请根据用户的输入给出建设性的反馈和建议。"
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    });

    return completion.data.choices[0].message.content;
  } catch (error) {
    console.error('AI Service Error:', error);
    throw new Error('AI服务生成响应失败');
  }
};

module.exports = { generateAIResponse };