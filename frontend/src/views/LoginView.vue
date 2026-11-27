<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const email = ref('alex@kanbanflow.com')
const password = ref('demo123')
const error = ref('')
const showPassword = ref(false)
const showForgot = ref(false)
const resetEmail = ref(email.value)
const resetSent = ref(false)

function submit() {
  if (!email.value.includes('@') || password.value.length < 6) {
    error.value = 'Enter a valid email and a password with at least 6 characters.'
    return
  }
  auth.login(email.value)
  router.push('/projects')
}

function sendReset() {
  if (!resetEmail.value.includes('@')) return
  resetSent.value = true
}

function openReset() {
  resetEmail.value = email.value
  resetSent.value = false
  showForgot.value = true
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-preview">
      <div class="preview-brand"><span><i class="bi bi-columns-gap"></i></span> KanbanFlow</div>
      <div class="preview-copy">
        <p class="eyebrow">Plan. Collaborate. Deliver.</p>
        <h1>Turn your team’s ideas into momentum.</h1>
        <p>One clear workspace for every project, task, and conversation.</p>
      </div>
      <div class="preview-board">
        <div class="preview-column">
          <div class="preview-heading"><span></span> Backlog</div>
          <div class="preview-task"><b>Website exploration</b><small><i class="bi bi-chat"></i> 4</small></div>
          <div class="preview-task short"><b>Analytics setup</b></div>
        </div>
        <div class="preview-column">
          <div class="preview-heading purple"><span></span> In progress</div>
          <div class="preview-task active"><b>Product launch</b><div class="preview-avatar">AM</div></div>
        </div>
        <div class="preview-column done-column">
          <div class="preview-heading green"><span></span> Done</div>
          <div class="preview-task"><b>Team kickoff</b><i class="bi bi-check-circle-fill text-success"></i></div>
        </div>
      </div>
    </section>

    <section class="auth-form-wrap">
      <form class="auth-form" @submit.prevent="submit">
        <div class="mobile-brand"><span><i class="bi bi-columns-gap"></i></span> KanbanFlow</div>
        <h2>Welcome back</h2>
        <p>Sign in to continue to your workspace.</p>

        <label>Email address</label>
        <div class="input-shell"><i class="bi bi-envelope"></i><input v-model="email" type="email" placeholder="you@company.com" /></div>

        <div class="label-row"><label>Password</label><button type="button" class="text-button" @click="openReset">Forgot password?</button></div>
        <div class="input-shell"><i class="bi bi-lock"></i><input v-model="password" :type="showPassword ? 'text' : 'password'" placeholder="Enter your password" /><button type="button" @click="showPassword = !showPassword"><i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i></button></div>

        <p v-if="error" class="auth-error">{{ error }}</p>
        <button class="auth-submit" type="submit">Sign in <i class="bi bi-arrow-right"></i></button>
        <p class="switch-auth">New to KanbanFlow? <RouterLink to="/register">Create an account</RouterLink></p>
      </form>
    </section>

    <div v-if="showForgot" class="modal-backdrop" @click.self="showForgot = false">
      <form class="reset-modal" @submit.prevent="sendReset">
        <button type="button" class="reset-close" @click="showForgot = false"><i class="bi bi-x-lg"></i></button>
        <div class="reset-icon"><i class="bi bi-envelope-check"></i></div>
        <template v-if="!resetSent">
          <h2>Reset your password</h2>
          <p>We’ll send a secure reset link to your email.</p>
          <label>Email address</label>
          <input v-model="resetEmail" type="email" />
          <button class="auth-submit" type="submit">Send reset link</button>
        </template>
        <template v-else>
          <h2>Check your inbox</h2>
          <p>We sent a reset link to <b>{{ resetEmail }}</b>.</p>
          <button class="auth-submit" type="button" @click="showForgot = false">Back to sign in</button>
        </template>
      </form>
    </div>
  </main>
</template>
