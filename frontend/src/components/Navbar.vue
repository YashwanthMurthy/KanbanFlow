<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ref } from 'vue'

const auth = useAuthStore()
const router = useRouter()
const showNotifications = ref(false)

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <nav class="topbar">
    <button class="brand-button" @click="router.push('/projects')">
      <span class="brand-icon"><i class="bi bi-columns-gap"></i></span>
      <span>KanbanFlow</span>
    </button>

    <div class="topbar-actions">
      <button class="icon-button" aria-label="Notifications" @click="showNotifications = !showNotifications">
        <i class="bi bi-bell"></i>
        <span class="notification-dot"></span>
      </button>
      <div v-if="showNotifications" class="notification-panel">
        <div class="notification-heading"><strong>Notifications</strong><button @click="showNotifications = false"><i class="bi bi-x"></i></button></div>
        <div class="notification-item"><span class="notification-avatar">MK</span><p><b>Maya</b> commented on Project launch.<small>12 minutes ago</small></p></div>
        <div class="notification-item"><span class="notification-avatar green">NK</span><p><b>Noah</b> completed a task.<small>1 hour ago</small></p></div>
      </div>
      <div class="dropdown">
        <button class="profile-button" data-bs-toggle="dropdown" aria-expanded="false">
          <span class="avatar">{{ auth.user?.name?.charAt(0) || 'A' }}</span>
          <span class="profile-name">{{ auth.user?.name || 'Alex Morgan' }}</span>
          <i class="bi bi-chevron-down"></i>
        </button>
        <ul class="dropdown-menu dropdown-menu-end profile-menu">
          <li><span class="dropdown-item-text">{{ auth.user?.email }}</span></li>
          <li><hr class="dropdown-divider" /></li>
          <li><button class="dropdown-item" @click="logout"><i class="bi bi-box-arrow-right me-2"></i>Sign out</button></li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.topbar {
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #eeedf3;
  background: rgba(255, 255, 255, 0.94);
  padding: 0 34px;
  backdrop-filter: blur(14px);
  position: sticky;
  top: 0;
  z-index: 30;
}
.brand-button {
  display: flex;
  align-items: center;
  gap: 10px;
  border: 0;
  background: transparent;
  color: #1d1a34;
  font-size: 18px;
  font-weight: 800;
}
.brand-icon {
  display: grid;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  place-items: center;
  background: #7367e8;
  color: white;
  font-size: 17px;
}
.topbar-actions, .profile-button {
  display: flex;
  align-items: center;
}
.topbar-actions { gap: 12px; }
.icon-button {
  position: relative;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 12px;
  background: #f7f7fb;
  color: #716d81;
}
.notification-dot {
  position: absolute;
  width: 7px;
  height: 7px;
  border: 2px solid white;
  border-radius: 50%;
  background: #ef7d6d;
  top: 8px;
  right: 9px;
}
.profile-button {
  gap: 9px;
  border: 0;
  background: transparent;
  color: #57546a;
  font-size: 14px;
  font-weight: 700;
}
.avatar {
  display: grid;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  place-items: center;
  background: #ddd8ff;
  color: #5d50c7;
  font-weight: 800;
}
.profile-button i { font-size: 11px; }
.profile-menu { border: 1px solid #eeeaf5; box-shadow: 0 12px 32px rgba(55,50,82,.12); }
.notification-panel { position:absolute;top:62px;right:116px;width:320px;border:1px solid #ece9f2;border-radius:14px;background:white;padding:10px;box-shadow:0 18px 44px rgba(48,43,74,.16);z-index:50 }
.notification-heading { display:flex;align-items:center;justify-content:space-between;padding:4px 6px 10px;font-size:13px }.notification-heading button{border:0;background:none;color:#aaa6b4}
.notification-item { display:flex;gap:9px;border-radius:10px;padding:9px }.notification-item:hover{background:#f8f7fb}.notification-avatar{display:grid;flex:none;width:34px;height:34px;border-radius:50%;place-items:center;background:#e7e3fc;color:#6658c8;font-size:9px;font-weight:900}.notification-avatar.green{background:#dcf1e9;color:#4a9279}.notification-item p{margin:0;font-size:12px}.notification-item small{display:block;margin-top:3px;color:#aaa6b4}
@media (max-width: 600px) {
  .topbar { padding: 0 16px; }
  .profile-name { display: none; }
}
</style>
