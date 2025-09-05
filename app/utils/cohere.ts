
export async function getCohereResponse(messages: any[]) {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://interviewgpt-repl.com",
      "X-Title": "InterviewGPT",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      "model": "openai/gpt-oss-120b:free",
      "messages": messages.map(msg => ({
        role: msg.role,
        content: msg.content
      }))
    })
  });

  const data = await response.json();
  return data.choices[0].message.content;
}
