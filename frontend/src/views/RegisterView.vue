<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')

function submit() {
  if (!name.value.trim() || !email.value.includes('@') || password.value.length < 6) {
    error.value = 'Complete all fields and use a password with at least 6 characters.'
    return
  }
  auth.login(email.value, name.value)
  router.push('/projects')
}
</script>

<template>
  <main class="auth-page register-page">
    <section class="auth-preview">
      <div class="preview-brand"><span><i class="bi bi-columns-gap"></i></span> KanbanFlow</div>
      <div class="preview-copy">
        <p class="eyebrow">Built for focused teams</p>
        <h1>Create a workspace where work feels lighter.</h1>
        <p>Move from planning to delivery without losing context.</p>
      </div>
    </section>
    <section class="auth-form-wrap">
      <form class="auth-form" @submit.prevent="submit">
        <h2>Create your account</h2>
        <p>Start organizing work in minutes.</p>
        <label>Full name</label>
        <div class="input-shell"><i class="bi bi-person"></i><input v-model="name" type="text" placeholder="Alex Morgan" /></div>
        <label>Email address</label>
        <div class="input-shell"><i class="bi bi-envelope"></i><input v-model="email" type="email" placeholder="you@company.com" /></div>
        <label>Password</label>
        <div class="input-shell"><i class="bi bi-lock"></i><input v-model="password" type="password" placeholder="At least 6 characters" /></div>
        <p v-if="error" class="auth-error">{{ error }}</p>
        <button class="auth-submit" type="submit">Create account <i class="bi bi-arrow-right"></i></button>
        <p class="switch-auth">Already have an account? <RouterLink to="/login">Sign in</RouterLink></p>
      </form>
    </section>
  </main>
</template>
