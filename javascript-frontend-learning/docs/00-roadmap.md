# Roadmap học JavaScript cho Frontend

> 13 giai đoạn, từ biến/scope đến mini project xử lý invoice. Học tuần tự — mỗi giai đoạn dùng kiến thức giai đoạn trước.
>
> Mọi bài tập dùng domain thực tế (customer, product, invoice — mock data có sẵn trong `src/data/`), không dùng `foo`/`bar`, không thuật toán nặng.

## Tổng quan

| # | Giai đoạn | Thư mục thực hành | Thời gian gợi ý | Trạng thái |
| --- | --- | --- | --- | --- |
| 1 | Variables, scope, hoisting | `lessons/01-variables-scope` | 1–2 ngày | ⬜ |
| 2 | Function | `lessons/02-functions` | 2 ngày | ⬜ |
| 3 | Object và Array | `lessons/03-object-array` | 2–3 ngày | ⬜ |
| 4 | Destructuring, spread, rest | `lessons/04-destructuring-spread-rest` | 2 ngày | ⬜ |
| 5 | Array methods thực tế | `lessons/05-array-methods` | 3–4 ngày | ⬜ |
| 6 | Condition, null, undefined | `lessons/06-condition-nullish` | 2 ngày | ⬜ |
| 7 | Copy, reference, immutability | `lessons/07-copy-reference` | 2–3 ngày | ⬜ |
| 8 | Modules | `lessons/08-modules` | 1–2 ngày | ⬜ |
| 9 | Promise, async/await | `lessons/09-promise-async-await` | 3–4 ngày | ⬜ |
| 10 | Error handling | `lessons/10-error-handling` | 2 ngày | ⬜ |
| 11 | API data processing | `lessons/11-api-data-processing` | 3–4 ngày | ⬜ |
| 12 | DOM và event cơ bản | `lessons/12-dom-events` | 2–3 ngày | ⬜ |
| 13 | Mini practice | `lessons/13-mini-practice` | 5–7 ngày | ⬜ |

---

## Giai đoạn 1: Variables, scope, hoisting

**Mục tiêu:** Hiểu cách khai báo biến và phạm vi biến — nền của mọi thứ.

**Nội dung:** `var`, `let`, `const`; block scope, function scope, global scope; hoisting; temporal dead zone; quy tắc chọn `const` hay `let`.

**Bài tập:**

- Refactor một đoạn code dùng `var` sang `let`/`const`.
- Tìm lỗi scope trong đoạn code giả lập xử lý customer (mentor sẽ đưa code có bug).

---

## Giai đoạn 2: Function

**Mục tiêu:** Viết function rõ ràng, dễ tái sử dụng.

**Nội dung:** function declaration, function expression, arrow function (và khác biệt), parameter, default parameter, return value, callback function, pure function và side effect cơ bản.

**Bài tập:**

- Viết function format tên customer.
- Viết function tính tổng tiền invoice (dùng `src/data/invoices.js`).
- Viết function nhận callback để filter dữ liệu.

---

## Giai đoạn 3: Object và Array

**Mục tiêu:** Xử lý dữ liệu object/array — dạng dữ liệu chiếm 90% công việc frontend.

**Nội dung:** object property, nested object, array of object, thêm/sửa/xóa property, truy cập dữ liệu an toàn, dynamic key, `Object.keys`, `Object.values`, `Object.entries`.

**Bài tập:**

- Tạo danh sách customer (rồi so sánh với `src/data/customers.js`).
- Tìm customer theo id.
- Cập nhật trạng thái customer.
- Group product theo category.

---

## Giai đoạn 4: Destructuring, spread, rest

**Mục tiêu:** Viết code ngắn gọn, hiện đại — cú pháp gặp khắp nơi trong Vue 3.

**Nội dung:** object/array destructuring, rename khi destructuring, default value, spread object/array, rest parameter, clone object/array cơ bản.

**Bài tập:**

- Tách thông tin customer từ object.
- Merge filter object (filter mặc định + filter user chọn).
- Clone danh sách product và thêm item mới.
- Viết function nhận nhiều invoice bằng rest parameter.

---

## Giai đoạn 5: Array methods thực tế

**Mục tiêu:** Thành thạo bộ công cụ xử lý dữ liệu quan trọng nhất của frontend.

**Nội dung:** `map`, `filter`, `find`, `some`, `every`, `reduce`, `includes`, `sort` (chú ý: sort mutate!), `flatMap` cơ bản, chain nhiều method.

**Bài tập:**

- Lọc customer active.
- Tìm invoice theo code.
- Kiểm tra có product hết hàng không.
- Tính tổng tiền invoice (items × quantity, trừ discount).
- Group item theo transaction code.
- Sắp xếp product theo tên.
- Tạo dữ liệu hiển thị table từ API response.
- Hoàn thiện dần `src/utils/arrayHelpers.js`.

---

## Giai đoạn 6: Condition, null, undefined

**Mục tiêu:** Tránh loại bug số 1 của frontend: `Cannot read properties of undefined`.

**Nội dung:** truthy/falsy, `null` vs `undefined`, `==` vs `===`, optional chaining `?.`, nullish coalescing `??`, khác biệt `??` và `||` (bẫy với `0` và `''`), guard clause, early return.

**Bài tập (mock data trong repo cố tình có email/phone/discount bị null/thiếu):**

- Xử lý customer không có email.
- Xử lý invoice không có discount.
- Xử lý API response data null.
- Viết function lấy tên hiển thị an toàn.

---

## Giai đoạn 7: Copy, reference, immutability

**Mục tiêu:** Hiểu vì sao sửa object/array chỗ này làm thay đổi dữ liệu chỗ kia — gốc rễ của rất nhiều bug Vue khó hiểu.

**Nội dung:** primitive vs reference type, shallow copy, deep copy cơ bản, mutation, immutability, clone object/array, `structuredClone` cơ bản.

**Bài tập:**

- Clone customer trước khi sửa (làm form edit không phá data gốc).
- Cập nhật một item trong array không mutate array gốc.
- So sánh shallow copy và deep copy với nested object.
- Refactor code mutate sang immutable.
- Hoàn thiện `src/utils/objectHelpers.js`.

---

## Giai đoạn 8: Modules

**Mục tiêu:** Tách code thành file rõ ràng — bước đầu của "tổ chức project".

**Nội dung:** `export`/`import`, default export vs named export (và khi nào dùng gì), tách utils, tách mock data, tách service, quy tắc đặt tên file.

**Bài tập:**

- Hoàn thiện `src/utils/formatCurrency.js` và `formatDate.js` (đã viết ở Bài 02, giờ chuẩn hóa export).
- Import mock data từ `src/data/` vào bài thực hành.
- Tách customerService (chuẩn bị cho Bài 09).

---

## Giai đoạn 9: Promise, async/await

**Mục tiêu:** Hiểu rõ luồng bất đồng bộ — không còn "vì sao data undefined lúc đầu".

**Nội dung:** synchronous vs asynchronous, callback, Promise, `.then`/`.catch`/`.finally`, async function, `await`, `Promise.all`, `Promise.race` cơ bản, loading state, error state.

**Bài tập:**

- Viết mock API lấy danh sách customer (điền vào `src/services/mockApi.js` — setTimeout giả lập delay, có case lỗi ngẫu nhiên).
- Hiển thị loading giả lập (console hoặc DOM đơn giản).
- Xử lý API success/error.
- Gọi song song customer và product bằng `Promise.all`.

---

## Giai đoạn 10: Error handling

**Mục tiêu:** Xử lý lỗi chủ động thay vì để app trắng màn hình.

**Nội dung:** `try/catch`, `throw`, custom error message, fallback value, validate data trước khi xử lý, phân biệt lỗi logic và lỗi API, ghi log phục vụ debug.

**Bài tập:**

- Viết function parse response an toàn.
- Viết function lấy error message (fallback khi error không có message).
- Xử lý lỗi khi API trả data không đúng format.
- Tạo fallback UI message.

---

## Giai đoạn 11: API data processing

**Mục tiêu:** Kỹ năng "ăn tiền" của frontend: biến response backend thành dữ liệu UI sạch.

**Nội dung:** map DTO sang UI model, normalize data, filter/search/sort từ response, pagination data, response wrapper, empty/null data, transform nested data.

**Bài tập:**

- Chuyển API customer response sang table rows.
- Tính tổng invoice từ danh sách detail.
- Group transaction detail theo code.
- Tạo dữ liệu select option từ product list.
- Xử lý response wrapper dạng `{ Status, MessageText, Data }` (mở rộng `mockApi.js` trả về format này).

---

## Giai đoạn 12: DOM và event cơ bản

**Mục tiêu:** Hiểu nền tảng browser mà Vue đang abstract giúp — để biết Vue "làm hộ" mình cái gì.

**Nội dung:** `querySelector`, `addEventListener`, event object, input event, submit event, `preventDefault`, event bubbling cơ bản, `dataset`, render list thủ công (ở mức hiểu bản chất, không luyện sâu).

**Bài tập (render vào `#app` trong `index.html`):**

- Tạo form customer bằng JS thuần.
- Render danh sách customer.
- Search customer theo keyword.
- Submit form thêm customer (thêm vào list, render lại).

---

## Giai đoạn 13: Mini practice — Customer Invoice Processor

**Mục tiêu:** Tổng hợp toàn bộ kiến thức JavaScript, tự code 100%.

**Yêu cầu:**

- Mock data customer + invoice (dùng `src/data/`).
- Function search/filter customer/invoice.
- Function tính tổng tiền (items, discount, theo customer).
- Function group invoice theo customer.
- Function format tiền/ngày (dùng utils đã tách).
- Mock API async (dùng `mockApi.js` với response wrapper).
- Xử lý loading/error đầy đủ.
- Transform response sang table rows, render vào `#app`.
- Tách module rõ ràng: data / services / utils / UI.

**Điều kiện hoàn thành:** chạy được end-to-end trong browser, AI review toàn bộ và tôi đã sửa theo review, điền tổng kết cuối vào `notes/summary.md`.

---

## Nguyên tắc học

1. Mỗi bài: đọc docs → gõ ví dụ → bài tập Mức 1 + 2 → chạy thử → AI review → sửa → ghi chú → commit.
2. Gặp lỗi: **đọc lỗi trước, đoán nguyên nhân trước**, rồi mới hỏi AI. Lỗi đáng nhớ ghi vào `notes/mistakes.md`.
3. Mock data cố tình có field null/thiếu — đừng sửa data cho sạch, hãy viết code chịu được data bẩn.
4. Cuối mỗi giai đoạn: điền `notes/summary.md`.
