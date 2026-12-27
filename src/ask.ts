import { generateText, type ModelMessage } from "ai";
import { model, modeLabel } from "./model.js";

console.log(`[모델] ${modeLabel}`);

let requestCount = 0; // 화면 출력용 번호일 뿐, 모델에는 전달하지 않습니다.

// 배달원 역할: 쪽지(messages)를 모델에게 전달하고, 답변을 받아서 돌려줍니다.
export async function ask(messages: ModelMessage[]): Promise<string> {
  requestCount += 1;
  console.log(`\n── 요청 ${requestCount} · 보낸 메시지 ${messages.length}개 ──`);
  for (const m of messages) console.log(`  ${m.role.padEnd(9)} | ${m.content}`);

  const { text } = await generateText({ model, messages });

  console.log(`  ▶ 답변    | ${text}`);
  return text;
}
