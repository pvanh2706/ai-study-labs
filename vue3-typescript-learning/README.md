# vue3-typescript-learning

Repo học tập cá nhân: củng cố JavaScript hiện đại, học **Vue 3 + TypeScript** theo hướng thực hành, với AI đóng vai mentor.

> ⚠️ Đây **không phải** project demo code sẵn. Đây là nơi **tôi tự code**. AI chỉ dựng khung, hướng dẫn, giao bài tập và review.

---

## 1. Mục tiêu repo

- Củng cố JavaScript hiện đại cần dùng trong Vue 3.
- Học TypeScript đủ để làm dự án frontend thực tế.
- Chuyển tư duy từ Vue 2 Options API sang Vue 3 Composition API.
- Biết cách tổ chức project Vue 3 + TypeScript: component, composable, service, store, type.
- Tự code được các màn hình CRUD thực tế (list, search, filter, form, modal, pagination).
- Là tài liệu học lâu dài: mỗi bài học có ghi chú, lỗi gặp phải, câu hỏi và tổng kết.

## 2. Đối tượng học

- Developer đã làm Vue 2 + JavaScript trong dự án thực tế.
- Đã quen component, gọi API, form/table/modal.
- Muốn học bài bản Vue 3, Composition API, TypeScript, Pinia, Vue Router mới, TanStack Query.

## 3. Kiến thức đầu vào

- HTML/CSS/JavaScript căn bản đến khá.
- Đã từng làm Vue 2 (Options API, `data`, `methods`, `computed`, `props`, `v-model`...).
- Biết gọi API bằng axios/fetch.
- Biết dùng git ở mức cơ bản (add, commit, branch).

## 4. Kết quả mong muốn sau khi học xong

- [ ] Viết component Vue 3 với `<script setup lang="ts">` một cách tự nhiên.
- [ ] Đọc và sửa lỗi TypeScript trong project Vue mà không hoảng.
- [ ] Tự tách được component, composable, service, type hợp lý — không over-engineering.
- [ ] Dùng đúng chỗ: local state, Pinia (global UI state), TanStack Query (server state).
- [ ] Tự xây dựng hoàn chỉnh mini project **Customer Management** (CRUD + search + filter + pagination + validate).
- [ ] Giải thích lại được các khái niệm bằng lời của mình.

## 5. Lộ trình học tổng quan

Chi tiết xem [docs/00-learning-roadmap.md](docs/00-learning-roadmap.md).

| Giai đoạn | Bài | Nội dung | Docs |
| --- | --- | --- | --- |
| 1 | 01 | JavaScript hiện đại | [01-js-modern.md](docs/01-js-modern.md) |
| 2 | 02 | TypeScript căn bản | [02-typescript-basic.md](docs/02-typescript-basic.md) |
| 3 | 03 | Vue 3 core | [03-vue3-core.md](docs/03-vue3-core.md) |
| 4 | 04 | Composition API nâng cao | [04-composition-api.md](docs/04-composition-api.md) |
| 5 | 05 | Component, props, emits, slots | [05-components-props-emits.md](docs/05-components-props-emits.md) |
| 6 | 06 | Vue Router | [06-router.md](docs/06-router.md) |
| 7 | 07 | Pinia | [07-pinia.md](docs/07-pinia.md) |
| 8 | 08 | API service layer | [08-api-services.md](docs/08-api-services.md) |
| 9 | 09 | TanStack Query | [09-tanstack-query.md](docs/09-tanstack-query.md) |
| 10 | 10 | Form validation | [10-form-validation.md](docs/10-form-validation.md) |
| 11 | 11 | Table, search, filter, pagination | [11-table-search-filter.md](docs/11-table-search-filter.md) |
| 12 | 12 | Reusable components | [12-reusable-components.md](docs/12-reusable-components.md) |
| 13 | 13 | Mini project: Customer Management | [13-mini-project.md](docs/13-mini-project.md) |

## 6. Cách học mỗi bài

Quy trình cố định cho mỗi bài:

1. Mở file bài học trong `docs/` — mentor sẽ điền chi tiết mục tiêu, kiến thức, ví dụ khi bắt đầu bài.
2. Đọc phần **Kiến thức cần nắm** và **So sánh với Vue 2**.
3. Tự gõ lại ví dụ nhỏ (không copy-paste).
4. Làm **bài tập Mức 1 và Mức 2** trong `src/modules/<bài>/`. Mức 3 là tùy chọn để luyện thêm.
5. Gửi code cho AI review → sửa theo review.
6. Trả lời **câu hỏi tự kiểm tra** bằng lời của mình.
7. Điền **Ghi chú sau khi học** trong file bài học, cập nhật `notes/mistakes.md` nếu gặp lỗi đáng nhớ.
8. Tick checklist hoàn thành → commit.

## 7. Quy tắc sử dụng AI agent

AI trong repo này là **mentor**, không phải người code hộ:

- ✅ AI được: dựng khung bài học, giải thích khái niệm, đưa ví dụ nhỏ, tạo bài tập, review code, giải thích lỗi, gợi ý refactor, đặt câu hỏi kiểm tra.
- ❌ AI không được: viết full code bài tập trước khi tôi tự làm, làm hộ mini project, đưa đáp án hoàn chỉnh ngay khi giao bài.
- **Tôi phải tự code để nhớ lâu.** Nếu bí quá 30–45 phút, hỏi AI **gợi ý hướng đi**, không xin code hoàn chỉnh.
- **Không copy toàn bộ code từ AI mà không hiểu.** Trước khi dùng bất kỳ đoạn code nào từ AI, phải giải thích lại được nó làm gì.
- Khi AI review xong, tôi tự sửa code — không nhờ AI sửa thẳng vào file (trừ file docs/notes).

## 8. Cách commit code

- **Mỗi bài học có commit riêng** (hoặc nhiều commit nhỏ theo từng bài tập).
- Format: [Conventional Commits](https://www.conventionalcommits.org/) — `type: mô tả ngắn bằng tiếng Anh`.

Ví dụ:

```txt
docs: add roadmap for vue3 typescript learning
feat: add js modern practice module
feat: practice ref and computed in vue3
refactor: extract customer filter composable
fix: correct type for customer api response
docs: update mistakes after typescript exercise
```

Quy ước type: `feat` (bài tập/tính năng mới), `fix` (sửa lỗi), `refactor` (cải thiện sau review), `docs` (ghi chú, tài liệu), `chore` (config, dependency).

## 9. Checklist hoàn thành (tổng)

- [ ] Giai đoạn 1 — JavaScript hiện đại
- [ ] Giai đoạn 2 — TypeScript căn bản
- [ ] Giai đoạn 3 — Vue 3 core
- [ ] Giai đoạn 4 — Composition API nâng cao
- [ ] Giai đoạn 5 — Component, props, emits, slots
- [ ] Giai đoạn 6 — Vue Router
- [ ] Giai đoạn 7 — Pinia
- [ ] Giai đoạn 8 — API service layer
- [ ] Giai đoạn 9 — TanStack Query
- [ ] Giai đoạn 10 — Form validation
- [ ] Giai đoạn 11 — Table, search, filter, pagination
- [ ] Giai đoạn 12 — Reusable components
- [ ] Giai đoạn 13 — Mini project Customer Management
- [ ] Điền `notes/summary.md` sau mỗi giai đoạn

## 10. Quy ước đặt tên file/thư mục

| Loại | Quy ước | Ví dụ |
| --- | --- | --- |
| Component | PascalCase | `CustomerTable.vue`, `BaseButton.vue` |
| Base/reusable component | Prefix `Base` | `BaseInput.vue`, `BaseModal.vue` |
| Page | PascalCase + hậu tố `Page` | `CustomerListPage.vue` |
| Composable | camelCase, prefix `use` | `useCustomerFilter.ts` |
| Store (Pinia) | camelCase + hậu tố `Store` trong tên file | `customerStore.ts` (export `useCustomerStore`) |
| Service | camelCase + hậu tố `Service` | `customerService.ts` |
| Type/interface | PascalCase, file kebab-case hoặc theo domain | `types/customer.ts` export `Customer`, `CustomerStatus` |
| Utils | camelCase | `formatDate.ts` |
| Thư mục | kebab-case | `src/modules/01-js-modern/` |
| Biến/function | camelCase, tiếng Anh | `fetchCustomerList` |

Comment trong code: tiếng Việt nếu cần giải thích, nhưng tên biến/hàm luôn tiếng Anh.

## 11. Cách chạy project

```bash
# Cài dependency lần đầu
npm install

# Chạy dev server
npm run dev

# Kiểm tra lỗi TypeScript (nên chạy thường xuyên khi học)
npm run type-check

# Build production
npm run build
```

> 📌 **Lưu ý về dependency:** package.json ban đầu chỉ có Vue + Vite + TypeScript. Các thư viện khác sẽ **cài khi học đến bài tương ứng** để hiểu rõ mình đang thêm gì:
>
> - Bài 06: `npm install vue-router@4`
> - Bài 07: `npm install pinia`
> - Bài 08: `npm install axios`
> - Bài 09: `npm install @tanstack/vue-query`
> - Bài 10: `npm install vee-validate zod @vee-validate/zod`

## 12. Cách ghi chú sau mỗi bài học

Sau **mỗi bài**:

1. Điền mục "Ghi chú sau khi học" ở cuối file bài học trong `docs/`.
2. Gặp lỗi đáng nhớ → ghi vào [notes/mistakes.md](notes/mistakes.md).
3. Có câu hỏi chưa rõ → ghi vào [notes/questions.md](notes/questions.md), quay lại trả lời sau.
4. Sau khi AI review code → lưu kết quả review vào [notes/review-log.md](notes/review-log.md).

Sau **mỗi giai đoạn**: điền tổng kết vào [notes/summary.md](notes/summary.md) — đây là bước quan trọng nhất để biến kiến thức thành của mình.
