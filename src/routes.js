import Main from './views/Main.vue'
import NotFound from './views/NotFound.vue'
import { createRouter, createWebHashHistory, createWebHistory } from 'vue-router'
 import store from '@/store/index'
 import { computed } from 'vue'
/** @type {import('vue-router').RouterOptions['routes']} */
export const routes = [
  {
    path: '/',
    name: 'Main',
    meta: { title: 'Main' ,},
    component: Main,
    redirect: '/home',
  },
  {
    path: '/home',
    name: 'Home',
    meta: { title: 'Home',requireAuth: true },
    component: () => import('./views/Home.vue')
  },
  {
    path: '/metting',
    name: 'Metting',
    meta: { title: 'Metting',requireAuth: true },
    component: () => import('./views/Metting.vue')
  },
  {
    path: '/livemetting',
    name: 'LiveMetting',
    meta: { title: 'LiveMetting',requireAuth: true },
    component: () => import('./views/LiveMetting.vue')
  },
  {
    path: '/register',
    name: 'Register',
    meta: { title: 'Register',requiresVisitor: true },
    component: () => import('./views/Register.vue')
  },
  {
    path: '/login',
    name: 'Login',
    meta: { title: 'Login', requiresVisitor: true},
    component: () => import('./views/Login.vue')
  },
  {
    path: '/demoplay',
    name: 'DemoPlay',
    meta: { title: 'DemoPlay', requiresVisitor: true},
    component: () => import('./views/DemoPlay.vue')
  },

  // {
  //   path: '/appDown',
  //   name: 'AppDown',
  //   meta: { title: 'AppDown', },
  //   component: () => import('./views/Down.vue')
  // },
  // {
  //   path: '/chat',
  //   name: 'Chat',
  //   meta: { title: 'Chat' },
  //   component: () => import('./views/chat.vue')
  // },
  // {
  //   path: '/downui',
  //   name: 'DownUI',
  //   meta: { title: 'DownUI' },
  //   component: () => import('./views/DownUi.vue')
  // },
  // {
  //   path: '/download',
  //   name: 'DownLoad',
  //   meta: { title: 'DownLoad',requiresVisitor: true },
  //   component: () => import('./views/DownLoad.vue')
  // },
  { path: '/:path(.*)', component: NotFound },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const loginInfo = computed(()=> store.getters["app/LoginData"])
  // console.log(loginInfo.value);
  const token = loginInfo.value?.token
  console.log(token,"router token");
  if (to.matched.some(record => record.meta.requiresVisitor)
  ) {
    if (token) {
      next('/')
    } else {
      next()
    }
  } else if (to.matched.some(record => record.meta.requireAuth)) {
    if (!token) {
      next('/login')
    } else {
      next()
    }
  } else {
    next()
  }
  // next()

});


/* Default title tag */
const defaultDocumentTitle = 'Metting'

router.afterEach(to => {
  /* Set document title from route meta */

  if (to.meta && to.meta.title) {
    document.title = `${defaultDocumentTitle}  —  ${to.meta.title}`
  } else {
    document.title = defaultDocumentTitle
  }
})


export default router