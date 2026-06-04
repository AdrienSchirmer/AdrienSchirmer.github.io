import { createApp } from 'vue'
import App from './App.vue'
import { vReveal } from './directives/vReveal.js'
import './assets/global.css'

const app = createApp(App)
app.directive('reveal', vReveal)
app.mount('#app')
