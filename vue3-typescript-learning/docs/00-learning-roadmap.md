# Lộ trình học Vue 3 + TypeScript

> Lộ trình dành cho developer đã có kinh nghiệm Vue 2 + JavaScript, muốn học bài bản Vue 3, TypeScript và cách tổ chức frontend thực tế.
>
> Nguyên tắc xuyên suốt: **học đến đâu, tự code đến đó**. Mỗi giai đoạn có sản phẩm đầu ra cụ thể trong `src/modules/`.

## Tổng quan

| # | Giai đoạn | Module thực hành | Thời gian gợi ý | Trạng thái |
| --- | --- | --- | --- | --- |
| 1 | Ôn JavaScript hiện đại | `01-js-modern` | 3–5 ngày | ⬜ |
| 2 | TypeScript căn bản cho frontend | `02-typescript-basic` | 5–7 ngày | ⬜ |
| 3 | Vue 3 core | `03-vue3-core` | 5–7 ngày | ⬜ |
| 4 | Composition API nâng cao | `04-composition-api` | 3–5 ngày | ⬜ |
| 5 | Component, props, emits, slots | `05-components-props-emits` | 5–7 ngày | ⬜ |
| 6 | Vue Router | `06-router` | 3–4 ngày | ⬜ |
| 7 | Pinia | `07-pinia` | 3–4 ngày | ⬜ |
| 8 | API service layer | `08-api-services` | 3–5 ngày | ⬜ |
| 9 | TanStack Query cho Vue | `09-tanstack-query` | 5–7 ngày | ⬜ |
| 10 | Form validation | `10-form-validation` | 4–5 ngày | ⬜ |
| 11 | Table, search, filter, pagination | `11-table-search-filter` | 5–7 ngày | ⬜ |
| 12 | Reusable components | `12-reusable-components` | 5–7 ngày | ⬜ |
| 13 | Mini project: Customer Management | `13-mini-project` | 1–2 tuần | ⬜ |

Thời gian gợi ý tính theo ~1–2 giờ học/ngày. Học nhanh chậm tùy bạn — **hiểu và tự code được** quan trọng hơn đúng tiến độ.

---

## Giai đoạn 1: Ôn JavaScript hiện đại

**Mục tiêu:** Củng cố các cú pháp JS xuất hiện liên tục trong code Vue 3 và TypeScript, để khi học Vue 3 không bị vướng vì JS.

**Nội dung:**

- `const`, `let` (và vì sao không dùng `var`)
- Arrow function (và sự khác biệt về `this`)
- Destructuring (object, array, trong tham số hàm)
- Spread / rest
- Optional chaining `?.`
- Nullish coalescing `??`
- Array methods: `map`, `filter`, `reduce`, `some`, `every`, `find`
- `Promise`
- `async/await` + xử lý lỗi với `try/catch`
- Import/export module (named vs default)
- Shallow copy vs deep copy cơ bản

**Sản phẩm đầu ra:** các file bài tập xử lý dữ liệu thực tế (danh sách customer, invoice) trong `src/modules/01-js-modern/`.

**Liên hệ Vue:** hầu hết code trong `<script setup>` là các pattern này — ví dụ destructuring khi dùng composable, `map/filter` khi render list, `async/await` khi gọi API.

---

## Giai đoạn 2: TypeScript căn bản cho frontend

**Mục tiêu:** Dùng được TypeScript trong dự án Vue 3 — đọc hiểu lỗi type, tự khai báo type cho dữ liệu thực tế.

**Nội dung:**

- Primitive types: `string`, `number`, `boolean`
- Array type: `string[]`, `Customer[]`
- Object type
- `type` vs `interface` — khi nào dùng cái nào
- Optional property `?`
- Union type: `'active' | 'inactive'`
- Literal type
- Function type (tham số, return type)
- Generic cơ bản: `ApiResponse<T>`
- Type cho API response
- Type cho form data
- Type cho props/emits (sẽ dùng lại ở giai đoạn 5)
- `unknown`, `any`, `never` ở mức thực tế — vì sao hạn chế `any`

**Sản phẩm đầu ra:** file `src/modules/02-typescript-basic/` chứa type cho domain Customer/Product + các hàm có type đầy đủ, pass `npm run type-check`.

---

## Giai đoạn 3: Vue 3 core

**Mục tiêu:** Viết được component Vue 3 hiện đại với `<script setup lang="ts">`, hiểu reactivity mới.

**Nội dung:**

- Cấu trúc project Vue 3 với Vite (đã dựng sẵn trong repo — đọc hiểu từng file)
- Cấu trúc file `.vue`: template / script setup / style
- `ref` vs `reactive` — khi nào dùng gì
- `computed`
- `watch` vs `watchEffect`
- Lifecycle hooks: `onMounted`, `onUnmounted`... (so với `mounted`, `destroyed` của Vue 2)
- Template syntax, event binding (`@click`, `v-on`)
- Conditional rendering (`v-if` vs `v-show`)
- List rendering (`v-for` + `:key`)
- Class/style binding

**Sản phẩm đầu ra:** các component nhỏ trong `src/modules/03-vue3-core/` (counter, todo list, danh sách có filter đơn giản).

**So sánh Vue 2:** đây là giai đoạn "chuyển não" quan trọng nhất — `data()` → `ref/reactive`, `methods` → function thường, `computed` object → `computed()`.

---

## Giai đoạn 4: Composition API nâng cao

**Mục tiêu:** Biết tách logic ra composable — kỹ năng phân biệt dev Vue 3 tốt và dev Vue 3 mới học.

**Nội dung:**

- Custom composable là gì, cấu trúc chuẩn của một composable
- **Khi nào nên tách composable (và khi nào không)**
- Return state/function từ composable
- Composable có tham số
- Composable gọi API (loading/error/data)
- Composable với TypeScript (type tham số, type return)
- Tránh lạm dụng composable — không tách chỉ để "trông pro"

**Sản phẩm đầu ra:** `useCounter`, `useToggle`, `useFetch` (phiên bản học tập) trong `src/modules/04-composition-api/`.

---

## Giai đoạn 5: Component, props, emits, slots

**Mục tiêu:** Thiết kế component tái sử dụng — nền tảng cho giai đoạn 12.

**Nội dung:**

- `defineProps` (cú pháp type-based)
- `withDefaults`
- `defineEmits`
- `defineModel` (thay cho pattern `value` + `input` của Vue 2)
- Slot, named slot, scoped slot
- Component communication: props down, emits up
- Controlled vs uncontrolled component
- Thực hành: reusable input, reusable modal, reusable table cơ bản

**Sản phẩm đầu ra:** bộ component demo trong `src/modules/05-components-props-emits/`.

---

## Giai đoạn 6: Vue Router

**Mục tiêu:** Xây dựng điều hướng như dự án thực tế.

> 📦 Cài khi bắt đầu: `npm install vue-router@4`

**Nội dung:**

- Cấu hình router (`createRouter`, `createWebHistory`)
- Nested routes
- Route params (`/customers/:id`)
- Query string (`?page=2&keyword=abc`)
- Navigation guard cơ bản (`beforeEach`)
- Layout theo route
- Lazy loading page (`() => import(...)`)

**Sản phẩm đầu ra:** router thật cho repo trong `src/router/`, các page mẫu trong `src/pages/`.

---

## Giai đoạn 7: Pinia

**Mục tiêu:** Quản lý state toàn cục đúng cách — và biết khi nào **không cần** Pinia.

> 📦 Cài khi bắt đầu: `npm install pinia`

**Nội dung:**

- Setup store (cú pháp setup function)
- State, getter, action
- Store với TypeScript
- Khi nào dùng Pinia / khi nào chỉ cần local state hoặc composable
- **Phân biệt local state / server state / global state** — khái niệm quan trọng, sẽ dùng lại ở giai đoạn 9

**Sản phẩm đầu ra:** store demo (ví dụ `uiStore`: sidebar, theme) trong `src/stores/` + bài tập trong `src/modules/07-pinia/`.

---

## Giai đoạn 8: API service layer

**Mục tiêu:** Tách lớp gọi API rõ ràng — không gọi axios lung tung trong component.

> 📦 Cài khi bắt đầu: `npm install axios`

**Nội dung:**

- Axios instance (baseURL, interceptor cơ bản)
- Service file theo domain: `customerService`, `productService`
- API response type (dùng generic từ giai đoạn 2)
- Error handling
- Loading/error state
- Request params
- Mock API (json-server hoặc mock thủ công)

**Sản phẩm đầu ra:** `src/services/` với axios instance + ít nhất một domain service có type đầy đủ.

---

## Giai đoạn 9: TanStack Query cho Vue

**Mục tiêu:** Quản lý server state chuyên nghiệp — hiểu vì sao không nên nhét data từ API vào Pinia.

> 📦 Cài khi bắt đầu: `npm install @tanstack/vue-query`

**Nội dung:**

- `useQuery`, `useMutation`
- `queryKey` — cách đặt key đúng
- `enabled`
- `staleTime` vs `gcTime` (tên cũ: `cacheTime`)
- `invalidateQueries`
- Optimistic update cơ bản
- Phân biệt `isPending` vs `isFetching`
- Query cho list/detail, mutation cho create/update/delete

**Sản phẩm đầu ra:** màn list + detail dùng query, form create/delete dùng mutation trong `src/modules/09-tanstack-query/`.

---

## Giai đoạn 10: Form validation

**Mục tiêu:** Làm form thực tế, validate rõ ràng, có type.

> 📦 Cài khi bắt đầu: `npm install vee-validate zod @vee-validate/zod`

**Nội dung:**

- Form state
- Validate thủ công (để hiểu bản chất trước khi dùng thư viện)
- VeeValidate
- Zod schema (và so sánh nhanh với Yup)
- Error message
- Submit form, reset form
- Edit form (đổ dữ liệu cũ vào form)
- Type cho form data (suy ra từ Zod schema)

**Sản phẩm đầu ra:** form create/edit customer có validate trong `src/modules/10-form-validation/`.

---

## Giai đoạn 11: Table, search, filter, pagination

**Mục tiêu:** Làm màn hình quản trị điển hình — dạng màn hình gặp nhiều nhất trong công việc.

**Nội dung:**

- Table component
- Search keyword (kèm debounce)
- Filter theo trạng thái
- Sort
- Pagination
- Loading state / empty state
- Action column (edit/delete row)
- Modal confirm delete
- Server-side pagination cơ bản

**Sản phẩm đầu ra:** màn hình danh sách hoàn chỉnh trong `src/modules/11-table-search-filter/`.

---

## Giai đoạn 12: Reusable components

**Mục tiêu:** Tách bộ component dùng lại cho nhiều màn hình — tổng hợp kỹ năng giai đoạn 5.

**Nội dung (mỗi component là một bài tập nhỏ):**

- `BaseButton`, `BaseInput`, `BaseSelect`
- `BaseModal`, `ConfirmDialog`
- `BaseTable`
- `LoadingOverlay`, `EmptyState`
- `PageHeader`, `FormField`

**Sản phẩm đầu ra:** bộ component trong `src/components/` (đây là bộ sẽ dùng cho mini project).

---

## Giai đoạn 13: Mini project — Customer Management

**Mục tiêu:** Tổng hợp toàn bộ kiến thức vào một project nhỏ hoàn chỉnh, tự code 100%.

**Chức năng:**

- Danh sách customer (table + pagination)
- Tìm kiếm customer (debounce)
- Lọc theo trạng thái
- Xem chi tiết customer (route param)
- Thêm / sửa / xóa customer (modal confirm khi xóa)
- Validate form (VeeValidate + Zod)
- Mock API
- Server state bằng TanStack Query
- UI state bằng Pinia (chỉ những gì thật sự global)
- Tách component (dùng bộ Base từ giai đoạn 12) và composable hợp lý

**Sản phẩm đầu ra:** feature hoàn chỉnh trong `src/modules/13-mini-project/` (hoặc tổ chức thành `src/pages/customers/` như dự án thật — sẽ quyết định khi bắt đầu).

**Điều kiện hoàn thành:** chạy được end-to-end, pass type-check, AI review toàn bộ và tôi đã sửa theo review, điền tổng kết cuối cùng vào `notes/summary.md`.

---

## Nguyên tắc học

1. Không nhảy cóc giai đoạn — mỗi giai đoạn dùng kiến thức của giai đoạn trước.
2. Bài tập Mức 1 + Mức 2 là bắt buộc, Mức 3 là luyện thêm.
3. Bí quá 30–45 phút mới hỏi AI, và chỉ xin **gợi ý hướng**, không xin code hoàn chỉnh.
4. Mỗi bài xong: ghi chú → review → commit → mới sang bài mới.
5. Cuối mỗi giai đoạn: điền `notes/summary.md`.
