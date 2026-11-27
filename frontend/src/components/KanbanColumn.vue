<script setup>
import draggable from 'vuedraggable'
import TaskCard from './TaskCard.vue'

defineProps({
  column: { type: Object, required: true },
})
const emit = defineEmits(['open-task', 'add-task', 'move-task'])

function changed(event, column) {
  if (event.added) {
    emit('move-task', event.added.element.id, column.id, event.added.newIndex)
  }
}

</script>

<template>
  <section class="kanban-column">
    <header class="column-header">
      <div><span class="column-dot" :style="{ background: column.color }"></span><h2>{{ column.name }}</h2><span class="task-count">{{ column.tasks.length }}</span></div>
      <button aria-label="Add task to this column" title="Add task" @click="$emit('add-task', column.id)"><i class="bi bi-plus-lg"></i></button>
    </header>
    <draggable
      :list="column.tasks"
      item-key="id"
      group="tasks"
      ghost-class="drag-ghost"
      @change="changed($event, column)"
      class="task-list"
    >
      <template #item="{ element }">
        <TaskCard :task="element" @open="$emit('open-task', $event)" />
      </template>
    </draggable>
    <button class="add-task" @click="$emit('add-task', column.id)"><i class="bi bi-plus-lg"></i> Add task</button>
  </section>
</template>

<style scoped>
.kanban-column { width:280px;flex:none;border-radius:15px;background:#f1f0f5;padding:10px;align-self:flex-start; }.column-header { height:42px;display:flex;align-items:center;justify-content:space-between;padding:0 4px 0 6px; }.column-header > div { display:flex;align-items:center;gap:8px; }.column-dot { width:8px;height:8px;border-radius:50%; }.column-header h2 { margin:0;font-size:13px;color:#4e4a60; }.task-count { display:grid;width:21px;height:21px;border-radius:7px;place-items:center;background:#e5e3eb;color:#938fa0;font-size:10px;font-weight:800; }.column-header button { border:0;background:none;color:#aaa6b5; }.task-list { min-height:34px; }.add-task { width:100%;height:38px;border:0;border-radius:10px;background:transparent;color:#9a96a7;font-size:12px;font-weight:800;text-align:left;padding:0 8px; }.add-task i { margin-right:5px; }.drag-ghost { opacity:.45;transform:rotate(2deg); }
</style>
