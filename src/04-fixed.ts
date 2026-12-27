// [AI 답변 예시] 실행 결과를 알려 주고 다시 받은 수정본입니다. (prompts.md의 질문 2)
import type { ModelMessage } from "ai";
import { ask } from "./ask.js";

const messages: ModelMessage[] = [];

async function chat(userText: string) {
  messages.push({ role: "user", content: userText });
  const answer = await ask(messages);
  messages.push({ role: "assistant", content: answer }); // 받은 답변도 담습니다
}

await chat("제 이름은 민수예요");
await chat("제 이름이 뭐예요?");
await chat("방금 뭐라고 답하셨어요?");
