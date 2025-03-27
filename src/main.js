import { createApp } from 'vue'
import './tailwind.css'
import App from './App.vue'
import router from './routes.js'
// import { createRouter, createWebHistory } from 'vue-router'
// import { MotionPlugin } from '@vueuse/motion'
import store from './store'
import Vant from 'vant';
import 'vant/lib/index.css';


const app = createApp(App)


app.use(router)
app.use(store)
// app.use(MotionPlugin)
app.use(Vant); // Register all Vant UI components globally
app.mount('#app')
