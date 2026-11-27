import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ProjectsView from '../views/ProjectsView.vue'
import BoardView from '../views/BoardView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/projects' },
    { path: '/login', component: LoginView, meta: { guest: true } },
    { path: '/register', component: RegisterView, meta: { guest: true } },
    { path: '/projects', component: ProjectsView, meta: { auth: true } },
    { path: '/boards/:id', component: BoardView, meta: { auth: true } },
  ],
})

router.beforeEach((to) => {
  const session = localStorage.getItem('kanbanflow-session')
  if (to.meta.auth && !session) return '/login'
  if (to.meta.guest && session) return '/projects'
  return true
})

export default router
