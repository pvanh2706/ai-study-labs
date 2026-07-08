# Roadmap học TypeScript cho Frontend

> 12 giai đoạn, từ kiểu dữ liệu cơ bản đến type cho Vue 3 props/emits/composable. Học tuần tự — mỗi giai đoạn dùng kiến thức của giai đoạn trước.
>
> Ví dụ và bài tập luôn dùng domain thực tế: customer, product, invoice, API response, form data — không dùng `foo`/`bar`.

## Tổng quan

| # | Giai đoạn | Thư mục thực hành | Thời gian gợi ý | Trạng thái |
| --- | --- | --- | --- | --- |
| 1 | Basic types | `lessons/01-basic-types` | 1–2 ngày | ⬜ |
| 2 | Object và Array | `lessons/02-object-array` | 2–3 ngày | ⬜ |
| 3 | Function types | `lessons/03-function-types` | 2–3 ngày | ⬜ |
| 4 | Union/Literal type | `lessons/04-union-literal` | 2–3 ngày | ⬜ |
| 5 | Type vs Interface | `lessons/05-type-vs-interface` | 1–2 ngày | ⬜ |
| 6 | Generics cơ bản | `lessons/06-generics` | 3–4 ngày | ⬜ |
| 7 | API response typing | `lessons/07-api-response` | 3–4 ngày | ⬜ |
| 8 | Form data typing | `lessons/08-form-types` | 2–3 ngày | ⬜ |
| 9 | Vue 3 props/emits | `lessons/09-vue-props-emits` | 3–4 ngày | ⬜ |
| 10 | Composable types | `lessons/10-composable-types` | 3–4 ngày | ⬜ |
| 11 | Error handling | `lessons/11-error-handling` | 2 ngày | ⬜ |
| 12 | Mini practice | `lessons/12-mini-practice` | 5–7 ngày | ⬜ |

---

## Giai đoạn 1: Basic types

**Mục tiêu:** Hiểu các kiểu dữ liệu cơ bản và khi nào cần khai báo type rõ.

**Nội dung:** `string`, `number`, `boolean`, `null`, `undefined`, `any`, `unknown`, `void`, `never`, type inference, explicit type annotation.

**Bài tập:**

- Khai báo thông tin customer/product/invoice bằng TypeScript.
- So sánh khi để TypeScript tự suy luận và khi khai báo type rõ — rút ra quy tắc "khi nào cần annotation".

---

## Giai đoạn 2: Object và Array

**Mục tiêu:** Type được object và array thực tế — dạng dữ liệu gặp nhiều nhất.

**Nội dung:** object type, array type, optional property `?`, readonly property, nested object, array of object, `Record` cơ bản.

**Bài tập:**

- Tạo danh sách customer có type (điền vào `src/mocks/customers.ts`).
- Viết function lọc customer theo status.
- Viết function tìm customer theo id (chú ý: kết quả có thể `undefined`).

---

## Giai đoạn 3: Function types

**Mục tiêu:** Type được input/output của function — hợp đồng rõ ràng giữa các phần code.

**Nội dung:** parameter type, return type, optional parameter, default parameter, function type, callback type, async function type (`Promise<T>`).

**Bài tập:**

- Viết function tính tổng tiền invoice.
- Viết function format tiền (điền vào `src/utils/formatCurrency.ts`).
- Viết function search list customer (điền vào `src/utils/arrayHelpers.ts`).

---

## Giai đoạn 4: Union type và Literal type

**Mục tiêu:** Dùng type để giới hạn giá trị hợp lệ — sức mạnh lớn nhất của TypeScript so với JavaScript.

**Nội dung:** union type, literal type, discriminated union cơ bản, type narrowing với `if`/`switch`, mô hình trạng thái loading/success/error.

**Bài tập:**

- Tạo `CustomerStatus = 'active' | 'inactive' | 'blocked'`.
- Tạo type trạng thái API: `idle | loading | success | error` (điền vào `src/types/common.ts`).
- Viết function xử lý UI state theo status (switch có narrowing, không sót case).

---

## Giai đoạn 5: Type vs Interface

**Mục tiêu:** Hết phân vân `type` hay `interface` — có quy tắc rõ để chọn.

**Nội dung:** khai báo `type`, khai báo `interface`, extend interface, intersection type, điểm giống/khác, quy tắc chọn thực tế trong frontend.

**Bài tập:**

- Tạo type/interface cho Customer, Product, Invoice.
- Refactor từ inline type trong lessons sang `src/types/customer.ts`, `product.ts`, `invoice.ts` — trải nghiệm việc tổ chức thư mục `types/`.

---

## Giai đoạn 6: Generics cơ bản

**Mục tiêu:** Hiểu generic để tái sử dụng type — không sợ chữ `<T>` nữa.

**Nội dung:** generic function, generic type, generic interface, generic API response, generic list response, generic table column cơ bản.

**Bài tập:**

- Tạo `ApiResponse<T>` (điền vào `src/types/api.ts`).
- Tạo `PagedResult<T>`.
- Tạo function `getFirstItem<T>()`.
- Tạo type `TableColumn<T>` cơ bản.

---

## Giai đoạn 7: API response typing

**Mục tiêu:** Type được dữ liệu backend trả về — kỹ năng giá trị nhất khi vào dự án thật.

**Nội dung:** response wrapper, request payload, query params, nullable data, error response, mapping API data (DTO) sang UI data, service layer typing.

**Bài tập:**

- Tạo `CustomerDto`, `CreateCustomerRequest`, `UpdateCustomerRequest`, `CustomerListResponse`.
- Viết mock `customerService.ts` có type đầy đủ (điền vào `src/services/customerService.ts` — dùng Promise + setTimeout giả lập, không cần API thật).

---

## Giai đoạn 8: Form data typing

**Mục tiêu:** Type được form create/update — và hiểu utility types qua nhu cầu thật.

**Nội dung:** form model, create form type, update form type, optional/required field, form error type, `Partial`, `Pick`/`Omit` cơ bản.

**Bài tập:**

- Tạo `CustomerForm`, `CustomerFormErrors`.
- Viết function validate customer form (trả về errors có type).
- Viết function convert form data sang request payload.

---

## Giai đoạn 9: TypeScript trong Vue 3 props/emits

**Mục tiêu:** Áp dụng TypeScript vào component Vue 3 — bài đầu tiên dùng file `.vue`.

**Nội dung:** `<script setup lang="ts">`, `defineProps` (type-based), `withDefaults`, `defineEmits`, `defineModel`, type cho props, type cho event payload, slot cơ bản nếu cần.

**Bài tập:**

- Tạo `CustomerCard.vue` (props: customer, emits: view-detail với payload có type).
- Tạo `BaseButton.vue` (props variant/size với union type).
- Tạo `CustomerForm.vue` (defineModel + emit submit với payload là form data đã type ở Bài 08).

---

## Giai đoạn 10: TypeScript trong composable

**Mục tiêu:** Viết composable có type tốt — nơi TypeScript và Composition API gặp nhau.

**Nội dung:** return type của composable, parameter type, `Ref<T>` / `ComputedRef<T>`, generic composable cơ bản, composable xử lý list/search/filter.

**Bài tập:**

- Tạo `useCustomerFilter` (nhận list, trả về keyword, filtered list).
- Tạo `usePagination` (generic theo kiểu item).
- Tạo `useAsyncState<T>` cơ bản (data/status/error dùng type từ Bài 04).

---

## Giai đoạn 11: Error handling với TypeScript

**Mục tiêu:** Xử lý lỗi an toàn — hiểu vì sao `catch` nhận `unknown` và làm gì với nó.

**Nội dung:** `unknown` trong catch, kiểm tra error type (`instanceof`, type guard), custom error type, API error, fallback message, tránh dùng `any` để bỏ qua lỗi.

**Bài tập:**

- Viết type `ApiError`.
- Viết helper `getErrorMessage(error: unknown): string`.
- Áp dụng vào `customerService` từ Bài 07.

---

## Giai đoạn 12: Mini practice — Customer/Product Management Types

**Mục tiêu:** Tổng hợp toàn bộ kiến thức, tự code 100% không nhìn đáp án.

**Yêu cầu:**

- Type đầy đủ cho Customer/Product (`src/types/`).
- Mock data có type (`src/mocks/`).
- Service layer typed (`src/services/` — cả customerService và productService).
- Form type + validate function.
- List filter/search có type.
- Generic API response dùng xuyên suốt.
- Vue component đơn giản dùng props/emits typed.
- Composable typed.

**Điều kiện hoàn thành:** `npm run type-check` pass với **0 `any` không chủ đích**, AI review toàn bộ và tôi đã sửa, điền tổng kết cuối vào `notes/summary.md`.

---

## Nguyên tắc học

1. Mỗi bài: đọc docs → gõ ví dụ → bài tập Mức 1 + 2 → `type-check` → AI review → sửa → ghi chú → commit.
2. Lỗi đỏ là giáo viên: **đọc hết thông báo lỗi trước khi sửa**, ghi lỗi đáng nhớ vào `notes/mistakes.md`.
3. Không dùng `any` để né lỗi. Chưa biết type → `unknown`.
4. Cuối mỗi giai đoạn: điền `notes/summary.md`.
