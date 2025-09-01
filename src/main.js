import { createApp } from 'vue'
import App from './App.vue'
import router from './router' //导入route
import "normalize.css"
import "./assets/css/inedx.css"
import pinia from './stores'

const app = createApp(App)

app.use(pinia)
app.use(router)

app.mount('#app')
