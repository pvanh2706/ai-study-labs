# javascript-frontend-learning

Repo học và củng cố **JavaScript nền tảng cho frontend thực tế** — xử lý array/object, async/await, API data, error handling. Không hàn lâm, không thuật toán nặng.

> ⚠️ Đây là nơi **tôi tự code**. AI đóng vai mentor: hướng dẫn, giao bài tập, review, giải thích lỗi — không code hộ.

---

## 1. Mục tiêu project

- Củng cố nền tảng JavaScript thật chắc: biến, scope, function, object/array.
- Dùng thành thạo array methods, destructuring, spread/rest, optional chaining.
- Hiểu rõ shallow/deep copy, mutation — vì sao "sửa chỗ này mà hỏng chỗ kia".
- Hiểu rõ Promise, async/await và luồng gọi API: loading → success/error.
- Xử lý dữ liệu backend trả về thành dữ liệu UI (map DTO, normalize, group).
- Debug lỗi JavaScript phổ biến — đọc lỗi thay vì đoán mò.
- Refactor code cũ sang cách viết hiện đại, dễ đọc hơn.
- Chuẩn bị tư duy để học Vue 3 và TypeScript nhẹ nhàng hơn.

## 2. Vì sao cần học chắc JavaScript trước Vue 3/TypeScript

- **JavaScript là nền tảng của Vue và TypeScript.** Code trong `<script setup>` của Vue 3 chủ yếu là JavaScript hiện đại: destructuring, arrow function, array methods, async/await.
- TypeScript = JavaScript + type. Nếu JS chưa vững, học TS sẽ thành "học hai thứ chưa hiểu cùng lúc".
- 80% bug frontend thực tế là bug JavaScript: null/undefined từ API, mutate nhầm dữ liệu, async chưa xong đã dùng data — không phải bug framework.
- Reactivity của Vue (vì sao sửa nested object không re-render, vì sao phải clone trước khi sửa) chỉ hiểu được khi hiểu reference vs value.

## 3. Kiến thức đầu vào

- Đã làm frontend thực tế với Vue 2 + JavaScript.
- Biết gọi API, xử lý form, table/list.
- Biết dùng git cơ bản.

## 4. Kết quả mong muốn

Thước đo cuối khóa: tự code được **Bài 13: Customer Invoice Processor** (search/filter, tính tổng, group, format, mock API async, loading/error, transform data, tách module) mà không nhìn đáp án — và giải thích được từng dòng.

## 5. Lộ trình học

Chi tiết: [docs/00-roadmap.md](docs/00-roadmap.md)

| Bài | Nội dung | Docs |
| --- | --- | --- |
| 01 | Variables, scope, hoisting | [01-variables-scope.md](docs/01-variables-scope.md) |
| 02 | Function | [02-functions.md](docs/02-functions.md) |
| 03 | Object và Array | [03-object-array.md](docs/03-object-array.md) |
| 04 | Destructuring, spread, rest | [04-destructuring-spread-rest.md](docs/04-destructuring-spread-rest.md) |
| 05 | Array methods thực tế | [05-array-methods.md](docs/05-array-methods.md) |
| 06 | Condition, null, undefined | [06-condition-nullish.md](docs/06-condition-nullish.md) |
| 07 | Copy, reference, immutability | [07-copy-reference.md](docs/07-copy-reference.md) |
| 08 | Modules | [08-modules.md](docs/08-modules.md) |
| 09 | Promise, async/await | [09-promise-async-await.md](docs/09-promise-async-await.md) |
| 10 | Error handling | [10-error-handling.md](docs/10-error-handling.md) |
| 11 | API data processing | [11-api-data-processing.md](docs/11-api-data-processing.md) |
| 12 | DOM và event cơ bản | [12-dom-events.md](docs/12-dom-events.md) |
| 13 | Mini practice: Customer Invoice Processor | [13-mini-practice.md](docs/13-mini-practice.md) |

## 6. Cách học mỗi bài

1. Mở file bài học trong `docs/` — mentor điền chi tiết khi bắt đầu bài.
2. Đọc "Vấn đề thực tế" và "Kiến thức cần nắm".
3. Tự gõ lại ví dụ trong `src/lessons/<bài>/` — không copy-paste.
4. Làm bài tập **Mức 1 + Mức 2** (Mức 3 tùy chọn) — dùng mock data có sẵn trong `src/data/`.
5. Chạy thử: import file bài học vào `src/main.js`, xem console browser (hướng dẫn trong file).
6. Gửi code cho AI review → sửa theo review.
7. Trả lời câu hỏi tự kiểm tra, điền "Ghi chú sau khi học".
8. Commit.

## 7. Quy tắc sử dụng AI

- ✅ AI được: giải thích khái niệm, đưa ví dụ nhỏ, giao bài tập, review code, **giải thích vì sao code sai/chưa tốt** (không chỉ sửa), liên hệ với Vue khi phù hợp, gợi ý refactor.
- ❌ AI không được: viết full lời giải khi giao bài, **làm hết bài tập hộ tôi**, làm hộ Bài 13, biến bài học thành thuật toán nặng.
- **Không copy code mà không hiểu** — mỗi dòng tôi commit, tôi phải giải thích được.
- **Khi gặp lỗi: đọc lỗi trước khi nhờ AI sửa.** Tự đoán nguyên nhân → thử sửa → mới hỏi AI xác nhận.

## 8. Quy tắc tự code

- Ưu tiên `const`, chỉ dùng `let` khi cần gán lại. Không dùng `var` trong code mới.
- Function nhỏ, rõ nhiệm vụ. Tên biến/hàm thể hiện ý nghĩa (`activeCustomers`, không phải `arr2`).
- Tránh mutate dữ liệu nếu không cần — luôn nghĩ "hàm này có làm thay đổi dữ liệu gốc không?".
- Luôn nghĩ tới trường hợp null/undefined từ API (mock data trong repo này **cố tình có field bẩn**).
- Guard clause + early return để giảm nested if.
- Array methods đúng mục đích: cần biến đổi dùng `map`, cần lọc dùng `filter` — không lạm dụng `reduce` nếu code khó đọc.
- Logic dùng lại → tách vào `src/utils/`. Bài lớn → tách data/service.
- Async luôn có xử lý lỗi rõ ràng (`try/catch` hoặc `.catch`). **Không swallow error** — catch rỗng là cấm.

## 9. Quy tắc commit

Mỗi bài (hoặc mỗi bài tập) một commit riêng:

```txt
docs: add javascript learning roadmap
feat: practice variables and scope
feat: add customer array methods exercises
feat: create mock api with async await
refactor: extract invoice helpers
docs: update javascript mistakes notes
```

## 10. Checklist hoàn thành

- [ ] Bài 01 — Variables, scope, hoisting
- [ ] Bài 02 — Function
- [ ] Bài 03 — Object và Array
- [ ] Bài 04 — Destructuring, spread, rest
- [ ] Bài 05 — Array methods
- [ ] Bài 06 — Condition, null, undefined
- [ ] Bài 07 — Copy, reference, immutability
- [ ] Bài 08 — Modules
- [ ] Bài 09 — Promise, async/await
- [ ] Bài 10 — Error handling
- [ ] Bài 11 — API data processing
- [ ] Bài 12 — DOM và event
- [ ] Bài 13 — Mini practice
- [ ] `notes/summary.md` đủ tổng kết các giai đoạn

## 11. Cách chạy project

```bash
npm install    # cài lần đầu (chỉ có Vite)
npm run dev    # mở browser theo URL hiện ra, xem console (F12)
```

Cách chạy một bài học: import file bài học vào [src/main.js](src/main.js) (có hướng dẫn trong file), kết quả `console.log` hiện trong console browser. Bài 12–13 render UI vào `#app` trong [index.html](index.html).

## 12. Cách ghi chú lỗi JavaScript

Mỗi khi gặp lỗi làm mất >15 phút (hoặc bug "âm thầm" không có thông báo lỗi):

1. Ghi vào [notes/mistakes.md](notes/mistakes.md): code gây lỗi, thông báo lỗi nếu có, **nguyên nhân thật sự** (tự viết bằng lời của mình).
2. Câu hỏi chưa rõ → [notes/questions.md](notes/questions.md).
3. Kết quả review → [notes/review-log.md](notes/review-log.md).
4. Cuối mỗi giai đoạn → [notes/summary.md](notes/summary.md).
