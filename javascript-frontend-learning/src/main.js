// ── Cách chạy một bài học ──
// 1. Import file bài học vào đây, ví dụ khi học Bài 01:
//      import './lessons/01-variables-scope/practice.js'
// 2. Chạy `npm run dev`, mở browser và xem console (F12).
// 3. Sang bài mới thì comment/xóa import cũ để console không bị nhiễu.
//
// Bài 12 và 13 sẽ render UI vào #app thay vì chỉ dùng console.

const app = document.querySelector('#app')

app.innerHTML = `
  <h1>JavaScript Frontend Learning</h1>
  <p>Repo học JavaScript nền tảng cho frontend. Bắt đầu tại <code>docs/00-roadmap.md</code>.</p>
  <p>Mở console (F12) — kết quả các bài học thuần JS sẽ hiển thị ở đó.</p>
  <p>Xem hướng dẫn chạy bài học trong <code>src/main.js</code>.</p>
`

console.log('[javascript-frontend-learning] Sẵn sàng. Import file bài học vào src/main.js để bắt đầu.')
