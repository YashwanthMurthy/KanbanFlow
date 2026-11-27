<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import { useProjectsStore } from '../stores/projects'

const router = useRouter()
const store = useProjectsStore()
const showCreate = ref(false)
const name = ref('')
const description = ref('')
const starredOnly = ref(false)
const activeTab = ref('all')
const visibleProjects = computed(() =>
  starredOnly.value
    ? store.projects.filter((project) => project.starred)
    : activeTab.value === 'recent'
      ? store.projects.slice(0, 2)
      : store.projects,
)

function createProject() {
  if (!name.value.trim()) return
  store.createProject({ name: name.value.trim(), description: description.value.trim() })
  name.value = ''
  description.value = ''
  showCreate.value = false
}
</script>

<template>
  <div class="projects-page">
    <Navbar />
    <main class="projects-main">
      <header class="projects-header">
        <div>
          <p class="section-kicker">Workspace</p>
          <h1>Projects</h1>
        </div>
        <button class="create-project" @click="showCreate = true"><i class="bi bi-plus-lg"></i> New project</button>
      </header>

      <section class="stats-row">
        <div class="stat-card"><span class="stat-icon purple"><i class="bi bi-grid"></i></span><div><strong>{{ store.projects.length }}</strong><small>Active projects</small></div></div>
        <div class="stat-card"><span class="stat-icon coral"><i class="bi bi-check2-circle"></i></span><div><strong>12</strong><small>Tasks completed</small></div></div>
        <div class="stat-card"><span class="stat-icon green"><i class="bi bi-people"></i></span><div><strong>6</strong><small>Team members</small></div></div>
      </section>

      <div class="project-toolbar">
        <div class="project-tabs"><button :class="{ active: activeTab === 'all' }" @click="activeTab = 'all'; starredOnly = false">All projects</button><button :class="{ active: activeTab === 'recent' }" @click="activeTab = 'recent'; starredOnly = false">Recently viewed</button></div>
        <button class="filter-button" :class="{ active: starredOnly }" @click="starredOnly = !starredOnly"><i class="bi bi-sliders2"></i> {{ starredOnly ? 'Favorites only' : 'Filter' }}</button>
      </div>

      <section class="project-grid">
        <article v-for="project in visibleProjects" :key="project.id" class="project-card" @click="router.push(`/boards/${project.id}`)">
          <div class="project-cover" :style="{ '--project-color': project.color }">
            <div class="cover-grid"></div>
            <div class="cover-preview">
              <span></span><span></span><span></span>
              <div class="cover-task"></div>
              <div class="cover-task short"></div>
            </div>
            <button class="star-button" :class="{ starred: project.starred }" @click.stop="store.toggleStar(project.id)" aria-label="Toggle favorite">
              <i :class="project.starred ? 'bi bi-star-fill' : 'bi bi-star'"></i>
            </button>
          </div>
          <div class="project-content">
            <h2>{{ project.name }}</h2>
            <p>{{ project.description || 'A new collaborative workspace.' }}</p>
            <div class="project-meta"><div class="member-stack"><span>AM</span><span>MK</span><span>+</span></div><span><i class="bi bi-list-task"></i> 8 tasks</span></div>
          </div>
        </article>
      </section>
    </main>

    <div v-if="showCreate" class="modal-backdrop" @click.self="showCreate = false">
      <form class="create-modal" @submit.prevent="createProject">
        <div class="modal-heading"><div><p>Workspace</p><h2>Create project</h2></div><button type="button" @click="showCreate = false"><i class="bi bi-x-lg"></i></button></div>
        <label>Project name</label>
        <input v-model="name" autofocus placeholder="e.g. Marketing launch" />
        <label>Description</label>
        <textarea v-model="description" rows="3" placeholder="What will this project deliver?"></textarea>
        <div class="modal-actions"><button type="button" class="secondary" @click="showCreate = false">Cancel</button><button type="submit" class="primary">Create project</button></div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.projects-page { min-height: 100vh; background: #f8f8fb; }
.projects-main { max-width: 1180px; margin: 0 auto; padding: 38px 28px 60px; }
.projects-header { display: flex; align-items: end; justify-content: space-between; }
.section-kicker { margin: 0 0 4px; color: #9792a7; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .12em; }
.projects-header h1 { margin: 0; font-size: 38px; letter-spacing: -.04em; }
.create-project { height: 46px; border: 0; border-radius: 12px; background: #7367e8; color: white; padding: 0 18px; font-weight: 800; box-shadow: 0 10px 24px rgba(115,103,232,.18); }
.create-project i { margin-right: 7px; }
.stats-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 28px; }
.stat-card { height: 92px; display: flex; align-items: center; gap: 14px; border: 1px solid #efedf4; border-radius: 16px; background: white; padding: 16px; }
.stat-icon { display: grid; width: 48px; height: 48px; border-radius: 14px; place-items: center; }
.stat-icon.purple { background: #eeebff; color: #7569e8; }.stat-icon.coral { background: #fff0ec; color: #df8069; }.stat-icon.green { background: #e9f6f1; color: #4da889; }
.stat-card strong { display: block; font-size: 21px; }.stat-card small { color: #9692a3; }
.project-toolbar { height: 70px; display: flex; align-items: end; justify-content: space-between; border-bottom: 1px solid #ebe9f1; margin-bottom: 20px; }
.project-tabs { display: flex; gap: 22px; }.project-tabs button { height: 50px; border: 0; border-bottom: 2px solid transparent; background: none; color: #9894a5; font-size: 13px; font-weight: 800; }.project-tabs button.active { border-color: #7367e8; color: #4d4862; }
.filter-button { height: 38px; border: 1px solid #e8e5ef; border-radius: 10px; background: white; color: #77738a; margin-bottom: 12px; font-size: 13px; font-weight: 700; }.filter-button i { margin-right: 6px; }
.filter-button.active { border-color:#8172e8;background:#f3f1ff;color:#685bc9 }
.project-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.project-card { overflow: hidden; border: 1px solid #ebe8f2; border-radius: 18px; background: white; cursor: pointer; transition: transform .18s, box-shadow .18s; }.project-card:hover { transform: translateY(-4px); box-shadow: 0 16px 34px rgba(60,54,92,.10); }
.project-cover { position: relative; height: 150px; overflow: hidden; background: color-mix(in srgb, var(--project-color) 10%, white); }.cover-grid { position: absolute; inset: 0; background-image: linear-gradient(color-mix(in srgb, var(--project-color) 12%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in srgb, var(--project-color) 12%, transparent) 1px, transparent 1px); background-size: 20px 20px; }
.cover-preview { position: absolute; width: 220px; height: 120px; right: 24px; bottom: -18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; border-radius: 10px 10px 0 0; background: white; padding: 14px 10px; box-shadow: 0 10px 30px rgba(50,45,78,.12); transform: rotate(-2deg); }.cover-preview > span { height: 7px; border-radius: 8px; background: #eceaf2; }.cover-task { grid-column: span 2; height: 42px; border-radius: 7px; background: color-mix(in srgb, var(--project-color) 15%, white); border-left: 3px solid var(--project-color); }.cover-task.short { grid-column: span 1; background: #f5f3f8; border: 0; }
.star-button { position: absolute; right: 12px; top: 12px; width: 34px; height: 34px; border: 0; border-radius: 9px; background: rgba(255,255,255,.85); color: #aaa5b6; }.star-button.starred { color: #e5a64d; }
.project-content { padding: 18px; }.project-content h2 { margin: 0 0 7px; font-size: 17px; }.project-content p { height: 40px; margin: 0; color: #9793a3; font-size: 13px; }.project-meta { display: flex; align-items: center; justify-content: space-between; margin-top: 14px; color: #aaa6b4; font-size: 12px; }.member-stack { display: flex; }.member-stack span { width: 28px; height: 28px; display: grid; margin-right: -7px; border: 2px solid white; border-radius: 50%; place-items: center; background: #e8e4fc; color: #685ac9; font-size: 9px; font-weight: 800; }.member-stack span:last-child { background: #f3f1f7; color: #aaa6b4; }
.modal-backdrop { position: fixed; z-index: 100; inset: 0; display: grid; place-items: center; background: rgba(28,25,45,.32); backdrop-filter: blur(5px); }.create-modal { width: min(460px, calc(100% - 32px)); border-radius: 18px; background: white; padding: 24px; box-shadow: 0 24px 70px rgba(30,26,58,.20); }.modal-heading { display:flex; align-items:start; justify-content:space-between; }.modal-heading p { margin:0; color:#9a96a7; font-size:11px;text-transform:uppercase;font-weight:800; }.modal-heading h2 { margin:3px 0 18px;font-size:24px; }.modal-heading button { border:0;background:#f5f4f8;border-radius:9px;width:36px;height:36px;color:#77738a; }.create-modal label { display:block;margin:12px 0 7px;font-size:12px;font-weight:800;color:#5a566b; }.create-modal input,.create-modal textarea { width:100%; border:1px solid #e7e4ed;border-radius:10px;outline:0;padding:11px 12px; }.create-modal input:focus,.create-modal textarea:focus { border-color:#8172e8;box-shadow:0 0 0 4px rgba(129,114,232,.09); }.modal-actions { display:flex;justify-content:flex-end;gap:9px;margin-top:20px; }.modal-actions button { height:42px;border-radius:10px;padding:0 15px;font-weight:800; }.modal-actions .secondary { border:1px solid #e8e5ef;background:white;color:#77738a; }.modal-actions .primary { border:0;background:#7367e8;color:white; }
@media (max-width: 900px) { .project-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .projects-main { padding:28px 16px 50px; }.stats-row { grid-template-columns:1fr; }.project-grid { grid-template-columns:1fr; }.projects-header h1 { font-size:32px; }.create-project { padding:0 12px; }.project-toolbar { height:58px; }.project-tabs button:last-child { display:none; } }
</style>
