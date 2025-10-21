import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import './styles.css'
import 'bootstrap'
import { registerSW } from './lib/pwa'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
registerSW()
