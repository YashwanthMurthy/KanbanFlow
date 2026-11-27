import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const stored = JSON.parse(localStorage.getItem('kanbanflow-session') || 'null')
  const user = ref(stored)

  function login(email, name = '') {
    const nextUser = {
      id: 1,
      name: name || email
        .split('@')[0]
        .replace(/[._-]/g, ' ')
        .replace(/\b\w/g, (char) => char.toUpperCase()),
      email,
    }
    user.value = nextUser
    localStorage.setItem('kanbanflow-session', JSON.stringify(nextUser))
  }

  function logout() {
    user.value = null
    localStorage.removeItem('kanbanflow-session')
  }

  return { user, login, logout }
})
