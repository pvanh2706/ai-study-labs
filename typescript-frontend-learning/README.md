# typescript-frontend-learning

Repo học **TypeScript cho frontend** từ nền tảng đến mức dùng tốt trong dự án thực tế — API typing, form typing, props/emits, composable.

> ⚠️ Đây là nơi **tôi tự code**. AI đóng vai mentor: hướng dẫn, giao bài tập, review, giải thích lỗi — không code hộ.

---

## 1. Mục tiêu project

- Viết type cho object, array, function một cách tự nhiên.
- Phân biệt và dùng đúng `type` vs `interface`, union/literal type, generic cơ bản.
- Type được: API response, request payload, form data, props/emits Vue 3, composable, service layer.
- Xử lý đúng `unknown`, `any`, `null`, `undefined` — đặc biệt trong `catch`.
- **Đọc hiểu được lỗi TypeScript** — hết sợ chữ đỏ trong editor.
- Biết refactor JavaScript sang TypeScript và tổ chức thư mục `types/`.
- Biết tránh over-engineering type.

## 2. Vì sao frontend nên học TypeScript

- Dữ liệu từ backend là nguồn lỗi lớn nhất của frontend — thiếu field, sai tên, null bất ngờ. Type cho API response bắt các lỗi này **lúc code**, không phải lúc chạy.
- Refactor an toàn: đổi tên field một chỗ, compiler chỉ ra mọi chỗ cần sửa.
- Props/emits có type = component tự có tài liệu, dùng sai là biết ngay.
- Editor gợi ý chính xác (autocomplete) — code nhanh hơn chứ không chậm hơn.
- **TypeScript giúp phát hiện lỗi sớm, không phải để làm code phức tạp hơn** — nguyên tắc xuyên suốt repo này.

## 3. Kiến thức đầu vào

- JavaScript vững (đã làm dự án thực tế).
- Kinh nghiệm Vue 2; đang học Vue 3 (chỉ cần cho bài 09, 10, 12).
- Biết gọi API, xử lý form, xử lý list/table.

## 4. Kết quả mong muốn

Xem checklist mục tiêu ở phần 1 — cuối khóa tự đánh giá lại từng mục. Thước đo cuối cùng: hoàn thành **Bài 12: Mini Practice** (bộ type + service + form + component + composable hoàn chỉnh cho Customer/Product) mà không cần nhìn đáp án.

## 5. Lộ trình học

Chi tiết: [docs/00-roadmap.md](docs/00-roadmap.md)

| Bài | Nội dung | Docs |
| --- | --- | --- |
| 01 | Basic types | [01-basic-types.md](docs/01-basic-types.md) |
| 02 | Object và Array | [02-object-array.md](docs/02-object-array.md) |
| 03 | Function types | [03-function-types.md](docs/03-function-types.md) |
| 04 | Union type và Literal type | [04-union-literal.md](docs/04-union-literal.md) |
| 05 | Type vs Interface | [05-type-vs-interface.md](docs/05-type-vs-interface.md) |
| 06 | Generics cơ bản | [06-generics.md](docs/06-generics.md) |
| 07 | API response typing | [07-api-response.md](docs/07-api-response.md) |
| 08 | Form data typing | [08-form-types.md](docs/08-form-types.md) |
| 09 | TypeScript trong Vue 3 props/emits | [09-vue-props-emits.md](docs/09-vue-props-emits.md) |
| 10 | TypeScript trong composable | [10-composable-types.md](docs/10-composable-types.md) |
| 11 | Error handling với TypeScript | [11-error-handling.md](docs/11-error-handling.md) |
| 12 | Mini practice | [12-mini-practice.md](docs/12-mini-practice.md) |

Bài 01–08 và 11 là **thuần TypeScript** (file `.ts`). Chỉ bài 09, 10, 12 dùng component Vue.

## 6. Cách học mỗi bài

1. Mở file bài học trong `docs/` — mentor điền chi tiết khi bắt đầu bài.
2. Đọc phần "Vấn đề thực tế" và "So sánh JavaScript và TypeScript".
3. Tự gõ lại ví dụ trong `src/lessons/<bài>/` — quan sát editor báo gì.
4. Làm bài tập **Mức 1 + Mức 2** (Mức 3 tùy chọn).
5. Chạy `npm run type-check` — **đọc từng lỗi trước khi sửa**.
6. Gửi code cho AI review → sửa theo review.
7. Trả lời câu hỏi tự kiểm tra, điền "Ghi chú sau khi học".
8. Commit.

**Cách chạy thử code bài học:** import file bài học vào `src/main.ts` (có hướng dẫn trong file) rồi xem console browser khi `npm run dev`. Với đa số bài, `npm run type-check` pass đã là "chạy đúng".

## 7. Quy tắc sử dụng AI

- ✅ AI được: giải thích khái niệm, đưa ví dụ nhỏ, giao bài tập, review code, **giải thích vì sao TypeScript báo lỗi** (không chỉ đưa cách sửa), so sánh với JavaScript.
- ❌ AI không được: viết full lời giải khi giao bài, làm hộ bài 12, dùng kỹ thuật type nâng cao khi chưa cần.
- **Không copy code mà không hiểu** — mỗi type tôi viết, tôi phải giải thích được vì sao cần nó.
- Khi gặp lỗi: tự đọc lỗi → tự đoán nguyên nhân → mới hỏi AI xác nhận. Không paste lỗi cho AI sửa hộ ngay.

## 8. Quy tắc tự code

- **Không dùng `any` để né lỗi** nếu chưa hiểu nguyên nhân — chưa biết type thì dùng `unknown` rồi narrow dần.
- **Đọc lỗi TypeScript trước khi sửa** — thông báo lỗi là bài học, không phải vật cản.
- Để TypeScript tự inference khi type đã rõ; khai báo rõ khi là API, props, emits, form, payload.
- Union/literal type cho status, mode, variant.
- Generic chỉ khi thật sự cần tái sử dụng.
- Type domain tách vào `src/types/`, đặt tên rõ nghĩa: `Customer`, `CustomerForm`, `CreateCustomerRequest`, `ApiResponse<T>`.
- Không tạo type phức tạp cho bài toán đơn giản — không over-engineering.

## 9. Quy tắc commit

Mỗi bài (hoặc mỗi bài tập) một commit riêng:

```txt
docs: add typescript learning roadmap
feat: practice basic types
feat: add typed customer list exercise
feat: create generic api response type
refactor: extract customer types
docs: update typescript mistakes notes
```

## 10. Checklist hoàn thành

- [ ] Bài 01 — Basic types
- [ ] Bài 02 — Object và Array
- [ ] Bài 03 — Function types
- [ ] Bài 04 — Union/Literal type
- [ ] Bài 05 — Type vs Interface
- [ ] Bài 06 — Generics
- [ ] Bài 07 — API response typing
- [ ] Bài 08 — Form data typing
- [ ] Bài 09 — Vue 3 props/emits
- [ ] Bài 10 — Composable types
- [ ] Bài 11 — Error handling
- [ ] Bài 12 — Mini practice
- [ ] `notes/summary.md` có đủ tổng kết các giai đoạn
- [ ] Tự đánh giá lại 100% mục tiêu ở phần 1

## 11. Cách chạy project

```bash
npm install              # cài lần đầu
npm run type-check       # lệnh quan trọng nhất của repo này — chạy thường xuyên
npm run type-check:watch # để chạy nền khi đang code
npm run dev              # dev server (cho bài 09, 10, 12 và chạy console)
npm run build            # build production
```

> tsconfig bật `strict` + `noUncheckedIndexedAccess` — chuẩn dự án thật, học nghiêm từ đầu.

## 12. Cách ghi chú lỗi TypeScript

Mỗi khi gặp lỗi TypeScript làm mình mất >15 phút:

1. **Copy nguyên văn thông báo lỗi** vào [notes/mistakes.md](notes/mistakes.md) (template có sẵn).
2. Ghi lại code gây lỗi.
3. Tự viết "nguyên nhân thật sự" bằng lời của mình — đây là phần giá trị nhất.
4. Ghi cách sửa và bài học rút ra.

Câu hỏi chưa rõ → [notes/questions.md](notes/questions.md). Kết quả review → [notes/review-log.md](notes/review-log.md). Tổng kết giai đoạn → [notes/summary.md](notes/summary.md).
