
import { getCohereResponse } from '../../utils/cohere';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    const response = await getCohereResponse(messages);
    
    // Create a proper streaming response
    const stream = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        
        // Stream the response character by character for better UX
        let index = 0;
        const streamInterval = setInterval(() => {
          if (index < response.length) {
            controller.enqueue(encoder.encode(response.slice(0, index + 1)));
            index += 3; // Stream 3 characters at a time
          } else {
            clearInterval(streamInterval);
            controller.close();
          }
        }, 50);
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to process chat request' }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
}
