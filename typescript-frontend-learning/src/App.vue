<script setup lang="ts">
// App.vue tối giản — project này học TypeScript, không học UI.
// Các bài 01–08, 11: thuần TypeScript, chạy qua console (xem hướng dẫn trong main.ts).
// Các bài 09, 10, 12: sẽ mount component thực hành vào đây.

const appName = 'TypeScript Frontend Learning'
</script>

<template>
  <main class="container">
    <h1>{{ appName }}</h1>
    <p>
      Bài học thuần TypeScript (01–08, 11): code trong <code>src/lessons/</code>, kiểm tra bằng
      <code>npm run type-check</code>, chạy thử qua console (xem <code>src/main.ts</code>).
    </p>
    <p>
      Bài có component Vue (09, 10, 12): mount component thực hành vào <code>App.vue</code> này.
    </p>
    <p>Bắt đầu tại <code>docs/00-roadmap.md</code>.</p>
  </main>
</template>

<style scoped>
.container {
  max-width: 720px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  color: #111827;
}

code {
  background: #f1f5f9;
  padding: 0.1rem 0.4rem;
  border-radius: 4px;
  font-size: 0.9em;
}
</style>
