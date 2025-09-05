import { google } from '@ai-sdk/google';
import { generateText, ModelMessage, Output } from 'ai';
import dotenv from 'dotenv';
import readline from 'readline';
import { book_appointment, call_whether } from './utils/tools';
import { System_prompt } from './utils/prompt';
dotenv.config();
const rl: readline.Interface = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const input = (question: string) => {
  return new Promise((resolve, reject) => {
    rl.question(question, function (answer) {
      resolve(answer);
    });
  });
};
const mapFunction: any = {
  call_whether: call_whether,
  book_appointment: book_appointment,
};
const messages: ModelMessage[] = [];
messages.push({
  role: 'system',
  content: System_prompt,
});
const process_to_llm = async (response: any) => {
  if (response.to === 'system') {
    const args = response.function_call.arguments;
    const fnName = response.function_call.function;
    const result = await mapFunction[fnName](...args);
    await process_to_llm(await sendToLlm(result, true, fnName));
  } else if (response.to === 'user') {
    console.log(response.message);
  }
};

async function sendToLlm(input: string, tool: boolean, toolName?: string) {
  if (tool) {
    const toolCallId = `${Date.now()}`;
    messages.push({
      role: 'tool',
      content: [
        {
          type: 'tool-result',
          toolName: toolName || 'unknown',
          output: { type: 'text', value: input },
          toolCallId: toolCallId,
        },
      ],
    });
  } else {
    messages.push({
      role: 'user',
      content: input,
    });
  }

  const { text }: any = await generateText({
    model: google('gemini-2.5-flash'),
    messages,
  });
  const parsedJson = JSON.parse(text);
  messages.push({ role: 'assistant', content: parsedJson.message });

  return parsedJson;
}
async function main() {
  while (true) {
    const query: any = await input('say something:');
    const response = await sendToLlm(query, false);
    await process_to_llm(response);
  }
}
main();
