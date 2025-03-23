
import { getCohereResponse } from '../../utils/cohere';
import { StreamingTextResponse } from 'ai';

export const runtime = 'edge';

export async function POST(req: Request) {
  const { messages } = await req.json();
  
  const response = await getCohereResponse(messages);
  
  // Convert the response to a ReadableStream
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(response);
      controller.close();
    },
  });

  return new StreamingTextResponse(stream);
}
