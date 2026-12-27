// [AI 답변 예시] 수업용으로 준비한 초안입니다. 일부러 한 부분을 빠뜨렸습니다.
// 무엇이 빠졌는지 실행하기 전에 먼저 찾아보세요. (사용한 질문: prompts.md의 질문 1)
import type { ModelMessage } from "ai";
import { ask } from "./ask.js";

const messages: ModelMessage[] = [];

async function chat(userText: string) {
  messages.push({ role: "user", content: userText });
  await ask(messages);
}

await chat("제 이름은 민수예요");
await chat("제 이름이 뭐예요?");
await chat("방금 뭐라고 답하셨어요?");
