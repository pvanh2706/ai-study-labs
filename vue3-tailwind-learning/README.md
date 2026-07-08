# vue3-tailwind-learning

Project học **Tailwind CSS** theo hướng thực hành, dùng Vue 3 + Vite + TypeScript làm môi trường.

> ⚠️ Project này tập trung học **Tailwind**, không học lại Vue 3. Vue chỉ là môi trường để dựng UI. Và đây **không phải** project demo code sẵn — phần thực hành do **tôi tự code**.

---

## 1. Mục tiêu project

- Biết cài và cấu hình Tailwind CSS v4 trong Vue 3 + Vite.
- Hiểu tư duy **utility-first CSS** — dựng UI nhanh mà không viết CSS riêng.
- Dựng được layout admin cơ bản (sidebar, header, main content).
- Tạo được các base component thường dùng (Button, Input, Card, Badge, Modal) với variant/size.
- Làm được responsive UI theo hướng mobile-first.
- Dựng được một mini Customer Management Dashboard hoàn chỉnh về UI.
- Biết khi nào viết class trực tiếp, khi nào dùng computed class, khi nào tách component.
- Có ghi chú (`notes/`) để sau này mở lại vẫn học tiếp được.

## 2. Vì sao tách Tailwind thành project riêng

- Học Tailwind lẫn trong project học Vue 3 (`vue3-typescript-learning`) sẽ làm loãng cả hai: vừa vật lộn với Composition API vừa vật lộn với class CSS.
- Tailwind là kỹ năng **nhìn UI → gõ class**, cần luyện lặp lại nhiều với đầu óc rảnh — không nên vừa luyện vừa nghĩ về reactivity.
- Project riêng cho phép mock data đơn giản, không router, không store — mọi năng lượng dồn vào UI.

## 3. Công nghệ sử dụng

| Công nghệ | Vai trò |
| --- | --- |
| Tailwind CSS v4 (`@tailwindcss/vite`) | **Trọng tâm học** |
| Vue 3 (`<script setup lang="ts">`) | Môi trường thực hành |
| Vite 6 | Build tool |
| TypeScript | Type cho props/data (đã biết từ repo kia) |

**Cố tình không dùng:** Pinia, Vue Router, TanStack Query, API thật, UI library (PrimeVue/shadcn...). Chuyển giữa các trang thực hành bằng state đơn giản trong [src/App.vue](src/App.vue).

## 4. Cách cài đặt

```bash
npm install
```

> 📌 Máy hiện tại chưa có pnpm nên project dùng **npm**. Nếu sau này cài pnpm (`npm i -g pnpm`), chỉ cần xóa `node_modules` + `package-lock.json` rồi chạy `pnpm install` — mọi thứ khác giữ nguyên.

Tailwind v4 đã được cấu hình sẵn theo cách chuẩn:

- `package.json`: `tailwindcss` + `@tailwindcss/vite`
- [vite.config.ts](vite.config.ts): thêm plugin `tailwindcss()`
- [src/style.css](src/style.css): `@import "tailwindcss";`
- **Không cần** `tailwind.config.js` / `postcss.config.js` (khác với Tailwind v3)

## 5. Cách chạy project

```bash
npm run dev          # dev server — mở browser theo URL hiện ra
npm run type-check   # kiểm tra lỗi TypeScript
npm run build        # build production
```

Màn hình chính có thanh điều hướng giữa 5 trang thực hành (Bài 01 → 05).

## 6. Lộ trình học

Chi tiết: [docs/00-roadmap.md](docs/00-roadmap.md)

| Bài | Nội dung | Trang thực hành | Docs |
| --- | --- | --- | --- |
| 01 | Tailwind Basic — utility-first, spacing, color, typography | `TailwindBasicPage.vue` | [01-tailwind-basic.md](docs/01-tailwind-basic.md) |
| 02 | Layout — flex, grid, admin layout | `LayoutPracticePage.vue` | [02-layout.md](docs/02-layout.md) |
| 03 | Components — variant, size, computed class | `ComponentsPracticePage.vue` | [03-components.md](docs/03-components.md) |
| 04 | Responsive — mobile-first, breakpoint, table/card | `ResponsivePracticePage.vue` | [04-responsive.md](docs/04-responsive.md) |
| 05 | Mini Dashboard — tổng hợp tất cả | `DashboardPracticePage.vue` | [05-mini-dashboard.md](docs/05-mini-dashboard.md) |

## 7. Quy tắc học Tailwind

1. **Gõ class bằng tay, không copy-paste** — tốc độ gõ class chính là kỹ năng cần luyện.
2. Luôn tự hỏi: "CSS thường sẽ viết thế nào?" trước khi tra class Tailwind tương ứng.
3. Mở [Tailwind docs](https://tailwindcss.com/docs) song song khi code — tra cứu là một phần của nghề.
4. Spacing nhất quán: chọn scale (2, 4, 6, 8...) và giữ đều trong toàn bộ UI.
5. Mobile-first: viết class cho mobile trước, thêm `md:` `lg:` sau.
6. Không dùng arbitrary value (`w-[137px]`) khi giá trị chuẩn dùng được.
7. Không viết CSS riêng trong `style.css` khi utility class giải quyết được.
8. Class quá dài/lặp lại → xem quy tắc trong [notes/ui-patterns.md](notes/ui-patterns.md) để quyết định: viết trực tiếp / computed class / tách component.

## 8. Quy tắc sử dụng AI agent

- ✅ AI được: giải thích khái niệm, đưa ví dụ nhỏ, giao bài tập, review UI/class, gợi ý refactor, chỉ ra lỗi dễ gặp.
- ❌ AI không được: dựng full UI hoàn chỉnh cho bài tập, đưa lời giải ngay khi giao bài, biến bài học thành bài Vue/Pinia/Router.
- **Không copy UI hoàn chỉnh từ AI mà không hiểu** — mỗi class trong code của tôi, tôi phải giải thích được nó làm gì.
- Review của AI tập trung vào **Tailwind/UI** (class dễ đọc, spacing, responsive, state hover/focus) nhiều hơn Vue.
- Nếu cần giải thích Vue 3, chỉ giải thích ngắn gọn vừa đủ.
- Bí quá 30 phút → hỏi AI **gợi ý hướng** (dùng nhóm class nào), không xin code hoàn chỉnh.

## 9. Quy tắc commit

Mỗi bài (hoặc mỗi bài tập) một commit riêng, theo Conventional Commits:

```txt
chore: setup tailwind v4 with vue3 vite
feat: build customer card with tailwind basics
feat: build admin layout with sidebar and header
feat: add base button with variant and size
refactor: extract badge component after review
docs: update ui patterns after responsive lesson
```

## 10. Checklist hoàn thành

- [ ] Bài 01 — Tailwind Basic (Customer Card)
- [ ] Bài 02 — Layout (Admin layout)
- [ ] Bài 03 — Components (BaseButton + các Base khác)
- [ ] Bài 04 — Responsive (Customer List table/card)
- [ ] Bài 05 — Mini Dashboard (Customer Management UI)
- [ ] Điền `notes/ui-patterns.md` với pattern của riêng tôi sau mỗi bài
- [ ] Mỗi bài đều được AI review và tôi đã sửa theo review
- [ ] Tôi giải thích lại được mọi class trong code của mình
