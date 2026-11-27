<script setup>
import { computed, reactive, ref, watch } from 'vue'

const props = defineProps({
  task: { type: Object, default: null },
  columnId: { type: Number, default: null },
  create: { type: Boolean, default: false },
})
const emit = defineEmits(['close', 'save', 'delete'])

const form = reactive({
  title: '',
  description: '',
  priority: 'med',
  assignee: 'Alex',
  due: 'Unscheduled',
})

watch(
  () => props.task,
  (task) => {
    if (task) {
      Object.assign(form, task)
    } else {
      Object.assign(form, {
        title: '',
        description: '',
        priority: 'med',
        assignee: 'Alex',
        due: 'Unscheduled',
      })
    }
  },
  { immediate: true },
)

const heading = computed(() => props.create ? 'Create a task' : 'Task details')
const commentText = ref('')
const comments = ref([
  { initials: 'MK', name: 'Maya Kim', body: 'Ready for review when the latest changes are published.' },
])

function addComment() {
  if (!commentText.value.trim()) return
  comments.value.push({ initials: 'AM', name: 'Alex Morgan', body: commentText.value.trim() })
  commentText.value = ''
}

function save() {
  if (!form.title.trim()) return
  emit('save', { ...form })
}
</script>

<template>
  <div class="modal-backdrop" @click.self="$emit('close')">
    <form class="task-modal" @submit.prevent="save">
      <header class="modal-header">
        <div><p>Task</p><h2>{{ heading }}</h2></div>
        <button type="button" @click="$emit('close')"><i class="bi bi-x-lg"></i></button>
      </header>

      <label>Title</label>
      <input v-model="form.title" placeholder="What needs to be done?" />

      <label>Description</label>
      <textarea v-model="form.description" rows="4" placeholder="Add useful context for the team"></textarea>

      <div class="field-grid">
        <div><label>Priority</label><select v-model="form.priority"><option value="low">Low</option><option value="med">Medium</option><option value="high">High</option></select></div>
        <div><label>Assignee</label><select v-model="form.assignee"><option>Alex</option><option>Maya</option><option>Noah</option><option>Sam</option></select></div>
      </div>

      <label>Due date</label>
      <input v-model="form.due" placeholder="e.g. Dec 12" />

      <div v-if="!create" class="comments-section">
        <div class="comments-heading"><span>Activity</span><span>{{ task?.comments || 0 }} comments</span></div>
        <div v-for="(comment, index) in comments" :key="index" class="comment"><span>{{ comment.initials }}</span><div><b>{{ comment.name }}</b><p>{{ comment.body }}</p></div></div>
        <div class="comment-composer"><i class="bi bi-person-circle"></i><input v-model="commentText" placeholder="Write a comment..." @keydown.enter.prevent="addComment" /><button type="button" @click="addComment" aria-label="Add comment"><i class="bi bi-send"></i></button></div>
      </div>

      <footer class="modal-footer">
        <button v-if="!create" type="button" class="delete-button" @click="$emit('delete', task.id)">Delete</button>
        <div><button type="button" class="cancel-button" @click="$emit('close')">Cancel</button><button type="submit" class="save-button">{{ create ? 'Create task' : 'Save changes' }}</button></div>
      </footer>
    </form>
  </div>
</template>

<style scoped>
.modal-backdrop { position:fixed;z-index:100;inset:0;display:grid;place-items:center;background:rgba(31,28,48,.38);backdrop-filter:blur(6px); }.task-modal { width:min(620px,calc(100% - 32px));max-height:calc(100vh - 32px);overflow:auto;border-radius:18px;background:white;padding:24px;box-shadow:0 24px 70px rgba(31,28,58,.24); }.modal-header { display:flex;justify-content:space-between;align-items:start; }.modal-header p { margin:0;color:#9a96a7;font-size:10px;text-transform:uppercase;letter-spacing:.12em;font-weight:900; }.modal-header h2 { margin:3px 0 18px;font-size:24px; }.modal-header button { width:36px;height:36px;border:0;border-radius:9px;background:#f5f4f8;color:#77738a; }.task-modal label { display:block;margin:13px 0 7px;color:#5a566b;font-size:12px;font-weight:800; }.task-modal input,.task-modal textarea,.task-modal select { width:100%;border:1px solid #e7e4ed;border-radius:10px;outline:0;background:white;padding:11px 12px;color:#403d50; }.task-modal input:focus,.task-modal textarea:focus,.task-modal select:focus { border-color:#8172e8;box-shadow:0 0 0 4px rgba(129,114,232,.09); }.field-grid { display:grid;grid-template-columns:1fr 1fr;gap:12px; }.comments-section { margin-top:20px;border-top:1px solid #efedf4;padding-top:16px; }.comments-heading { display:flex;justify-content:space-between;color:#77738a;font-size:11px;font-weight:800; }.comments-heading span:last-child { color:#aaa6b4; }.comment { display:flex;gap:9px;margin-top:12px; }.comment>span { display:grid;flex:none;width:32px;height:32px;border-radius:50%;place-items:center;background:#e7e3fc;color:#6658c8;font-size:9px;font-weight:900; }.comment b { font-size:11px; }.comment p { margin:3px 0 0;color:#858195;font-size:12px; }.comment-input { width:100%;height:42px;display:flex;align-items:center;gap:8px;border:1px solid #ebe8f1;border-radius:10px;background:#fafafd;margin-top:12px;padding:0 12px;color:#aaa6b4;text-align:left;font-size:12px; }.modal-footer { display:flex;align-items:center;justify-content:space-between;margin-top:22px;padding-top:16px;border-top:1px solid #efedf4; }.modal-footer>div { display:flex;gap:8px;margin-left:auto; }.modal-footer button { height:42px;border-radius:10px;padding:0 14px;font-weight:800; }.cancel-button { border:1px solid #e8e5ef;background:white;color:#77738a; }.save-button { border:0;background:#7367e8;color:white; }.delete-button { border:0;background:#fff0ed;color:#c65e54; }.comment-composer { height:42px;display:flex;align-items:center;gap:8px;border:1px solid #ebe8f1;border-radius:10px;background:#fafafd;margin-top:12px;padding:0 8px 0 12px;color:#aaa6b4 }.comment-composer input { height:38px;border:0!important;box-shadow:none!important;background:transparent!important;padding:0!important }.comment-composer button { width:34px!important;height:34px!important;flex:none;border:0;border-radius:8px!important;background:#7367e8!important;color:white;padding:0!important }
@media(max-width:600px){.field-grid{grid-template-columns:1fr}.task-modal{padding:18px}}
</style>
