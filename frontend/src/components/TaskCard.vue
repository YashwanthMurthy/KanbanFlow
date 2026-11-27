<script setup>
defineProps({
  task: { type: Object, required: true },
})
defineEmits(['open'])
</script>

<template>
  <article class="task-card" @click="$emit('open', task)">
    <div class="task-card-top">
      <span class="priority" :class="task.priority">{{ task.priority }}</span>
      <button aria-label="Open task details" @click.stop="$emit('open', task)" title="Open task details"><i class="bi bi-three-dots"></i></button>
    </div>
    <h3>{{ task.title }}</h3>
    <p>{{ task.description }}</p>
    <div class="task-footer">
      <span class="task-assignee" :title="task.assignee">{{ task.assignee?.charAt(0) || 'A' }}</span>
      <div class="task-signals">
        <span v-if="task.comments"><i class="bi bi-chat"></i> {{ task.comments }}</span>
        <span :class="{ urgent: task.due === 'Today' }"><i class="bi bi-calendar3"></i> {{ task.due }}</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.task-card { border:1px solid #ebe9f1;border-radius:13px;background:white;padding:13px;margin-bottom:10px;box-shadow:0 5px 14px rgba(64,58,94,.035);cursor:pointer;transition:transform .16s,box-shadow .16s,border-color .16s; }
.task-card:hover { transform:translateY(-2px);border-color:#ddd8ec;box-shadow:0 10px 20px rgba(64,58,94,.08); }
.task-card-top { display:flex;align-items:center;justify-content:space-between; }.task-card-top button { border:0;background:none;color:#aaa6b5;padding:0; }
.priority { border-radius:999px;padding:4px 7px;text-transform:uppercase;letter-spacing:.06em;font-size:9px;font-weight:900; }.priority.high { background:#fff0ec;color:#df8069; }.priority.med { background:#fff5df;color:#bd8a39; }.priority.low { background:#edf7f3;color:#579a84; }
.task-card h3 { margin:11px 0 5px;font-size:14px;line-height:1.35;color:#302d40; }.task-card p { height:34px;margin:0;overflow:hidden;color:#9894a4;font-size:12px;line-height:1.45; }
.task-footer { display:flex;align-items:center;justify-content:space-between;margin-top:12px; }.task-assignee { display:grid;width:28px;height:28px;border-radius:50%;place-items:center;background:#e7e3fc;color:#6658c8;font-size:10px;font-weight:900; }.task-signals { display:flex;gap:9px;color:#aaa6b4;font-size:10px; }.task-signals span { white-space:nowrap; }.task-signals i { margin-right:3px; }.task-signals .urgent { color:#d87667; }
</style>
