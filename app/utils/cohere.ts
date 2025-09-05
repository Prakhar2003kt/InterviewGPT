
export async function getCohereResponse(messages: any[]) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://interviewgpt-repl.com",
        "X-Title": "InterviewGPT",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "meta-llama/llama-3.2-3b-instruct:free",
        "messages": messages.map(msg => ({
          role: msg.role,
          content: msg.content
        }))
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`OpenRouter HTTP error ${response.status}:`, errorData);
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Check if the response has the expected structure
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      return data.choices[0].message.content;
    } else if (data.error) {
      console.error('OpenRouter API error:', data.error);
      throw new Error(`OpenRouter API error: ${data.error.message || 'Unknown error'}`);
    } else {
      console.error('Unexpected response structure:', data);
      throw new Error('Unexpected response structure from OpenRouter');
    }
  } catch (error) {
    console.error('OpenRouter request failed:', error);
    throw error; // Re-throw to let the API route handle it
  }
}
