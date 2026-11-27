import { defineStore } from 'pinia'
import { ref } from 'vue'

const seedColumns = [
  {
    id: 1,
    name: 'Backlog',
    color: '#9a94ad',
    tasks: [
      { id: 101, title: 'Research competitor dashboards', description: 'Review patterns and collect opportunities.', priority: 'med', assignee: 'Maya', comments: 3, due: 'Dec 8' },
      { id: 102, title: 'Define analytics events', description: 'Document events for the signup and activation funnel.', priority: 'high', assignee: 'Noah', comments: 1, due: 'Dec 10' },
    ],
  },
  {
    id: 2,
    name: 'In Progress',
    color: '#7569e8',
    tasks: [
      { id: 103, title: 'Build project overview', description: 'Create the overview section for the new workspace.', priority: 'high', assignee: 'Alex', comments: 6, due: 'Today' },
      { id: 104, title: 'Update component library', description: 'Standardize tokens and form controls.', priority: 'med', assignee: 'Maya', comments: 2, due: 'Dec 6' },
    ],
  },
  {
    id: 3,
    name: 'Review',
    color: '#e39c56',
    tasks: [
      { id: 105, title: 'QA responsive navigation', description: 'Check breakpoints and keyboard interactions.', priority: 'low', assignee: 'Sam', comments: 4, due: 'Tomorrow' },
    ],
  },
  {
    id: 4,
    name: 'Done',
    color: '#55ad93',
    tasks: [
      { id: 106, title: 'Create sprint roadmap', description: 'Align the team on priorities for the current cycle.', priority: 'med', assignee: 'Alex', comments: 8, due: 'Done' },
      { id: 107, title: 'Audit existing copy', description: 'Flag outdated text and content inconsistencies.', priority: 'low', assignee: 'Maya', comments: 1, due: 'Done' },
    ],
  },
]

export const useBoardStore = defineStore('board', () => {
  const stored = JSON.parse(localStorage.getItem('kanbanflow-board') || 'null')
  const columns = ref(stored || seedColumns)

  function persist() {
    localStorage.setItem('kanbanflow-board', JSON.stringify(columns.value))
  }

  function createTask(columnId, task) {
    const column = columns.value.find((item) => item.id === columnId)
    if (!column) return
    column.tasks.push({
      id: Date.now(),
      comments: 0,
      due: 'Unscheduled',
      assignee: 'Alex',
      priority: 'med',
      ...task,
    })
    persist()
  }

  function updateTask(taskId, updates) {
    for (const column of columns.value) {
      const task = column.tasks.find((item) => item.id === taskId)
      if (task) {
        Object.assign(task, updates)
        persist()
        return
      }
    }
  }

  function deleteTask(taskId) {
    for (const column of columns.value) {
      const index = column.tasks.findIndex((item) => item.id === taskId)
      if (index >= 0) {
        column.tasks.splice(index, 1)
        persist()
        return
      }
    }
  }

  function moveTask(taskId, targetColumnId, targetIndex) {
    let task = null
    for (const column of columns.value) {
      const index = column.tasks.findIndex((item) => item.id === taskId)
      if (index >= 0) {
        task = column.tasks.splice(index, 1)[0]
        break
      }
    }
    if (!task) return
    const target = columns.value.find((item) => item.id === targetColumnId)
    if (target) target.tasks.splice(targetIndex, 0, task)
    persist()
  }

  return { columns, persist, createTask, updateTask, deleteTask, moveTask }
})
