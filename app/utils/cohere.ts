
import { CohereClient } from 'cohere-ai';

const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY!
});

export async function getCohereResponse(messages: any[]) {
  const messageHistory = messages.map(msg => ({
    role: msg.role,
    message: msg.content
  }));

  const response = await cohere.chat({
    message: messageHistory[messageHistory.length - 1].message,
    chatHistory: messageHistory.slice(0, -1),
    model: 'command',
    temperature: 0.7,
  });

  return response.text;
}
