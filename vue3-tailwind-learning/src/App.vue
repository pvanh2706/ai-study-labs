<script setup lang="ts">
// App.vue chỉ làm một việc: điều hướng giữa các trang thực hành bằng state đơn giản.
// Không dùng Vue Router — router không phải trọng tâm của project này.
import { shallowRef, type Component } from 'vue'

import ComponentsPracticePage from './pages/ComponentsPracticePage.vue'
import DashboardPracticePage from './pages/DashboardPracticePage.vue'
import LayoutPracticePage from './pages/LayoutPracticePage.vue'
import ResponsivePracticePage from './pages/ResponsivePracticePage.vue'
import TailwindBasicPage from './pages/TailwindBasicPage.vue'

interface PracticePage {
  key: string
  label: string
  component: Component
}

const pages: PracticePage[] = [
  { key: 'basic', label: '01. Basic', component: TailwindBasicPage },
  { key: 'layout', label: '02. Layout', component: LayoutPracticePage },
  { key: 'components', label: '03. Components', component: ComponentsPracticePage },
  { key: 'responsive', label: '04. Responsive', component: ResponsivePracticePage },
  { key: 'dashboard', label: '05. Dashboard', component: DashboardPracticePage },
]

const currentPage = shallowRef<PracticePage>(pages[0])
</script>

<template>
  <div class="min-h-screen bg-gray-50 text-gray-900">
    <!-- Thanh điều hướng giữa các bài thực hành -->
    <nav class="border-b border-gray-200 bg-white px-4 py-3">
      <div class="mx-auto flex max-w-5xl flex-wrap items-center gap-2">
        <span class="mr-4 font-semibold">Tailwind Learning</span>
        <button
          v-for="page in pages"
          :key="page.key"
          class="rounded px-3 py-1.5 text-sm transition-colors"
          :class="
            currentPage.key === page.key
              ? 'bg-gray-900 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          "
          @click="currentPage = page"
        >
          {{ page.label }}
        </button>
      </div>
    </nav>

    <main class="mx-auto max-w-5xl">
      <component :is="currentPage.component" />
    </main>
  </div>
</template>
