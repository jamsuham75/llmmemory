// 이 파일은 "모델 쪽" 준비물입니다. 수업의 핵심 코드는 01, 02, 03 파일에 있습니다.
import { openai } from "@ai-sdk/openai";
import type { LanguageModel } from "ai";
import { MockLanguageModelV4 } from "ai/test";

type Received = { role: string; text: string };

// [모의 응답] 진짜 LLM이 아니라, 정해진 규칙으로 답을 만드는 함수입니다.
// 전역 변수도 저장소도 없습니다. 이번 호출에 받은 messages만 보고 답합니다.
function makeMockAnswer(messages: Received[]): string {
  const lastText = messages.at(-1)?.text ?? "";

  // 받은 user 메시지 안에서 "제 이름은 ○○예요"를 찾습니다.
  const name = messages
    .filter((m) => m.role === "user")
    .map((m) => m.text.match(/제 이름은 (.+?)(이에요|예요|입니다)/)?.[1])
    .findLast((found) => found !== undefined);

  // 받은 메시지 안에서 가장 최근의 assistant 답변을 찾습니다.
  const lastAnswer = messages.findLast((m) => m.role === "assistant")?.text;

  if (lastText.includes("뭐라고 답")) {
    return lastAnswer
      ? `방금 “${lastAnswer}”라고 답했어요.`
      : "이전에 제가 한 답변이 보이지 않아서 알 수 없어요.";
  }
  if (lastText.includes("이름이 뭐")) {
    return name
      ? `${name}님이라고 하셨어요.`
      : "죄송하지만, 이름을 알려주신 적이 없어서 알 수 없어요.";
  }
  if (lastText.includes("제 이름은")) return `반가워요, ${name}님!`;
  return "네, 알겠습니다!";
}

const mockModel = new MockLanguageModelV4({
  modelId: "mock-model",
  doGenerate: async ({ prompt }) => {
    const received = prompt.map((m) => ({
      role: m.role,
      text:
        typeof m.content === "string"
          ? m.content
          : m.content.map((part) => (part.type === "text" ? part.text : "")).join(""),
    }));
    return {
      content: [{ type: "text", text: makeMockAnswer(received) }],
      finishReason: { unified: "stop", raw: undefined },
      usage: {
        inputTokens: { total: 0, noCache: 0, cacheRead: 0, cacheWrite: 0 },
        outputTokens: { total: 0, text: 0, reasoning: 0 },
      },
      warnings: [],
    };
  },
});

// 기본은 모의 모델입니다. OPENAI_MODEL을 지정했을 때만 실제 API(유료)를 호출합니다.
const realModelId = process.env.OPENAI_MODEL;

export const model: LanguageModel = realModelId ? openai(realModelId) : mockModel;
export const modeLabel = realModelId ? `실제 호출: ${realModelId}` : "모의 응답 (mock)";
