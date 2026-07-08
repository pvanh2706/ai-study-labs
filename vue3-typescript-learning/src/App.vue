<script setup lang="ts">
// Đây là component gốc của app.
// Hiện tại chỉ hiển thị màn hình chào — bạn sẽ thay đổi nó dần qua từng bài học.
// Bài 03: thử ref/computed đầu tiên ngay tại đây.
// Bài 06: thay phần nội dung bằng <RouterView />.

const appName = 'Vue 3 + TypeScript Learning'
</script>

<template>
  <main class="container">
    <h1>{{ appName }}</h1>
    <p>Repo học tập đã sẵn sàng. Mở <code>docs/00-learning-roadmap.md</code> để bắt đầu.</p>
    <p>Bài đầu tiên: <code>docs/01-js-modern.md</code> — thực hành trong <code>src/modules/01-js-modern/</code>.</p>
  </main>
</template>

<style scoped>
.container {
  max-width: 720px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
}

code {
  background: #f1f5f9;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9em;
}
</style>
