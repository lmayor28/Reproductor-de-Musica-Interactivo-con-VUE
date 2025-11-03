import { createApp } from 'vue'
import { createPinia } from 'pinia' // 1. Importar Pinia

import App from './App.vue'
import './assets/main.css'

// Creamos la aplicación
const app = createApp(App)

// 2. Le decimos a Vue que use Pinia
app.use(createPinia())

// 3. Montamos la aplicación
app.mount('#app')

