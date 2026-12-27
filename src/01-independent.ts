import { ask } from "./ask.js";

// 첫 번째 요청
await ask([{ role: "user", content: "제 이름은 민수예요" }]);

// 두 번째 요청: 질문만 담았습니다.
await ask([{ role: "user", content: "제 이름이 뭐예요?" }]);
