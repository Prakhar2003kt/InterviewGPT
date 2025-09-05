
type Message = {
  role: string;
  content: string;
}

type Props = {
  messages: Message[];
  setMessage: (msg: string) => void;
}

export async function fetchAIResponse({messages, setMessage}: Props){
  try {
    const response = await fetch(`/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messages }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    if (!response.body) {
      throw new Error('No response body');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let text = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) {
        break;
      }
      
      const chunk = decoder.decode(value, { stream: true });
      text = chunk; // Use the latest chunk as it contains the cumulative text
      setMessage(text);
    }

    return text;
  } catch (error) {
    console.error('fetchAIResponse error:', error);
    throw error;
  }
}
