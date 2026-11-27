<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from '../components/Navbar.vue'
import KanbanColumn from '../components/KanbanColumn.vue'
import TaskModal from '../components/TaskModal.vue'
import { useBoardStore } from '../stores/board'

const route = useRoute()
const board = useBoardStore()
const search = ref('')
const priority = ref('all')
const modalTask = ref(null)
const modalColumnId = ref(null)
const isCreating = ref(false)
const activeView = ref('board')
const toast = ref('')

const visibleColumns = computed(() => board.columns.map((column) => ({
  ...column,
  tasks: column.tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.value.toLowerCase())
    const matchesPriority = priority.value === 'all' || task.priority === priority.value
    return matchesSearch && matchesPriority
  }),
})))

function openTask(task, columnId) {
  modalTask.value = task
  modalColumnId.value = columnId
  isCreating.value = false
}

function openCreate(columnId) {
  modalTask.value = null
  modalColumnId.value = columnId
  isCreating.value = true
}

function saveTask(form) {
  if (isCreating.value) {
    board.createTask(modalColumnId.value, form)
  } else {
    board.updateTask(modalTask.value.id, form)
  }
  closeModal()
}

function deleteTask(taskId) {
  board.deleteTask(taskId)
  closeModal()
}

function closeModal() {
  modalTask.value = null
  modalColumnId.value = null
  isCreating.value = false
}

function moveTask(taskId, targetColumnId, targetIndex) {
  board.moveTask(taskId, targetColumnId, targetIndex)
}

function clearFilters() {
  search.value = ''
  priority.value = 'all'
  toast.value = 'Filters cleared'
  window.setTimeout(() => { toast.value = '' }, 1800)
}

async function shareBoard() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    toast.value = 'Board link copied'
  } catch {
    toast.value = 'Board is ready to share'
  }
  window.setTimeout(() => { toast.value = '' }, 2200)
}
</script>

<template>
  <div class="board-page">
    <Navbar />
    <main class="board-main">
      <header class="board-header">
        <div class="board-title">
          <button class="back-button" @click="$router.push('/projects')"><i class="bi bi-arrow-left"></i></button>
          <div><p>Website Redesign</p><h1>Product launch board <i class="bi bi-star"></i></h1></div>
        </div>
        <div class="board-members"><div class="member-stack"><span>AM</span><span>MK</span><span>NK</span><span>+3</span></div><button class="share-button" @click="shareBoard"><i class="bi bi-person-plus"></i> Share</button></div>
      </header>

      <div class="board-toolbar">
        <div class="board-tabs"><button :class="{ active: activeView === 'board' }" @click="activeView = 'board'"><i class="bi bi-columns-gap"></i> Board</button><button :class="{ active: activeView === 'list' }" @click="activeView = 'list'"><i class="bi bi-list-task"></i> List</button><button :class="{ active: activeView === 'timeline' }" @click="activeView = 'timeline'"><i class="bi bi-calendar3"></i> Timeline</button></div>
        <div class="board-controls">
          <div class="search-shell"><i class="bi bi-search"></i><input v-model="search" placeholder="Search tasks" /></div>
          <select v-model="priority" aria-label="Filter by priority"><option value="all">All priorities</option><option value="high">High</option><option value="med">Medium</option><option value="low">Low</option></select>
          <button class="control-icon" aria-label="Clear filters" title="Clear filters" @click="clearFilters"><i class="bi bi-arrow-counterclockwise"></i></button>
        </div>
      </div>

      <div v-if="activeView === 'board'" class="kanban-scroll">
        <KanbanColumn
          v-for="column in visibleColumns"
          :key="column.id"
          :column="column"
          @open-task="openTask($event, column.id)"
          @add-task="openCreate"
          @move-task="moveTask"
        />
      </div>
      <div v-else-if="activeView === 'list'" class="alternate-view">
        <table>
          <thead><tr><th>Task</th><th>Status</th><th>Priority</th><th>Assignee</th><th>Due</th></tr></thead>
          <tbody>
            <tr v-for="column in visibleColumns" :key="column.id">
              <template v-for="task in column.tasks" :key="task.id">
                <td>{{ task.title }}</td><td><span class="status-name" :style="{ color: column.color }">{{ column.name }}</span></td><td>{{ task.priority }}</td><td>{{ task.assignee }}</td><td>{{ task.due }}</td>
              </template>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-else class="alternate-view timeline-view">
        <div v-for="(column, index) in visibleColumns" :key="column.id" class="timeline-row">
          <div class="timeline-date">{{ ['Mon','Tue','Wed','Thu'][index] || 'Fri' }}</div>
          <div class="timeline-track"><span v-for="task in column.tasks" :key="task.id" :style="{ '--timeline-color': column.color }">{{ task.title }}</span></div>
        </div>
      </div>
      <div v-if="toast" class="toast-message"><i class="bi bi-check-circle"></i>{{ toast }}</div>
    </main>

    <TaskModal
      v-if="modalTask || isCreating"
      :task="modalTask"
      :column-id="modalColumnId"
      :create="isCreating"
      @close="closeModal"
      @save="saveTask"
      @delete="deleteTask"
    />
  </div>
</template>

<style scoped>
.board-page { height:100vh;overflow:hidden;background:#fafafd; }.board-main { height:calc(100vh - 72px); }.board-header { height:88px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #efedf4;background:white;padding:0 34px; }.board-title { display:flex;align-items:center;gap:12px; }.back-button { width:38px;height:38px;border:1px solid #ebe8f0;border-radius:10px;background:white;color:#77738a; }.board-title p { margin:0 0 3px;color:#9a96a7;font-size:11px;font-weight:800; }.board-title h1 { margin:0;font-size:20px;letter-spacing:-.02em; }.board-title h1 i { color:#b6b1c2;font-size:13px;margin-left:5px; }.board-members { display:flex;align-items:center;gap:12px; }.member-stack { display:flex; }.member-stack span { width:34px;height:34px;display:grid;margin-left:-7px;border:2px solid white;border-radius:50%;place-items:center;background:#e7e3fc;color:#6658c8;font-size:9px;font-weight:900; }.member-stack span:nth-child(2) { background:#f7e4dc;color:#ba7662; }.member-stack span:nth-child(3) { background:#dfeef7;color:#5c91a8; }.member-stack span:nth-child(4) { background:#f1eff5;color:#9995a5; }.share-button { height:38px;border:1px solid #e8e5ef;border-radius:10px;background:white;color:#68647a;padding:0 12px;font-size:12px;font-weight:800; }.share-button i { margin-right:5px; }.board-toolbar { height:62px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #efedf4;background:white;padding:0 34px; }.board-tabs { display:flex;height:62px;gap:12px; }.board-tabs button { border:0;border-bottom:2px solid transparent;background:none;color:#9a96a7;font-size:12px;font-weight:800;padding:0 8px; }.board-tabs button i { margin-right:5px; }.board-tabs button.active { border-color:#7367e8;color:#504b64; }.board-controls { display:flex;align-items:center;gap:8px; }.search-shell { width:190px;height:38px;display:flex;align-items:center;gap:8px;border:1px solid #e8e5ef;border-radius:10px;padding:0 10px;color:#aaa6b4; }.search-shell input { width:100%;border:0;outline:0;font-size:12px; }.board-controls select { height:38px;border:1px solid #e8e5ef;border-radius:10px;background:white;color:#77738a;padding:0 30px 0 10px;font-size:12px; }.control-icon { width:38px;height:38px;border:1px solid #e8e5ef;border-radius:10px;background:white;color:#77738a; }.kanban-scroll { height:calc(100% - 150px);display:flex;align-items:flex-start;gap:14px;overflow-x:auto;padding:18px 34px 30px; }
@media(max-width:700px){.board-header{height:76px;padding:0 16px}.board-members .member-stack{display:none}.board-toolbar{height:auto;min-height:62px;align-items:flex-end;padding:0 16px}.board-tabs button:nth-child(n+2){display:none}.board-controls{padding:12px 0}.search-shell{width:140px}.board-controls select{max-width:110px}.kanban-scroll{height:calc(100% - 138px);padding:14px 16px 30px}.board-title h1{font-size:17px}}
.alternate-view{height:calc(100% - 150px);overflow:auto;margin:18px 34px;background:white;border:1px solid #efedf4;border-radius:14px;padding:10px}.alternate-view table{width:100%;border-collapse:collapse}.alternate-view th{text-align:left;height:44px;border-bottom:1px solid #efedf4;color:#9793a4;font-size:11px;text-transform:uppercase}.alternate-view td{height:54px;border-bottom:1px solid #f2f0f5;font-size:12px}.status-name{font-weight:800}.timeline-view{padding:16px}.timeline-row{display:grid;grid-template-columns:50px 1fr;gap:12px;margin-bottom:10px}.timeline-date{font-size:12px;font-weight:800;color:#77738a}.timeline-track{display:flex;gap:8px;min-height:40px;border-bottom:1px solid #efedf4}.timeline-track span{height:34px;border-left:3px solid var(--timeline-color);border-radius:8px;background:#f7f6fa;padding:8px 10px;font-size:11px}.toast-message{position:absolute;right:24px;bottom:24px;z-index:80;border-radius:10px;background:#2f2c43;color:white;padding:12px 16px;box-shadow:0 12px 30px rgba(38,34,65,.22);font-size:12px;font-weight:800}.toast-message i{margin-right:7px;color:#78c7ac}
</style>
