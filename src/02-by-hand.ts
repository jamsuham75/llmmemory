import type { ModelMessage } from "ai";
import { ask } from "./ask.js";

// 쪽지를 손으로 직접 씁니다. 지난 대화와 새 질문을 순서대로 적습니다.
const messages: ModelMessage[] = [
  { role: "user", content: "제 이름은 민수예요" }, //      내가 한 말
  { role: "assistant", content: "반가워요, 민수님!" }, //  모델이 한 말
  { role: "user", content: "제 이름이 뭐예요?" }, //       새 질문
];

await ask(messages);
