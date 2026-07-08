import { createApp } from 'vue'

import App from './App.vue'

// TODO (Bài 06): import router từ '@/router' và app.use(router)
// TODO (Bài 07): import createPinia từ 'pinia' và app.use(pinia)
// TODO (Bài 09): cấu hình VueQueryPlugin từ '@tanstack/vue-query'

const app = createApp(App)

app.mount('#app')
