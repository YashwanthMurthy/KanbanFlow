import { defineStore } from 'pinia'
import { ref } from 'vue'

const defaultProjects = [
  {
    id: 1,
    name: 'Website Redesign',
    description: 'Refresh the public website and design system.',
    color: '#7569e8',
    starred: true,
  },
  {
    id: 2,
    name: 'Mobile App',
    description: 'Ship the next mobile experience for customers.',
    color: '#ed8a72',
    starred: false,
  },
]

export const useProjectsStore = defineStore('projects', () => {
  const stored = JSON.parse(localStorage.getItem('kanbanflow-projects') || 'null')
  const projects = ref(stored || defaultProjects)

  function persist() {
    localStorage.setItem('kanbanflow-projects', JSON.stringify(projects.value))
  }

  function createProject(project) {
    projects.value.unshift({
      id: Date.now(),
      description: '',
      starred: false,
      color: '#7569e8',
      ...project,
    })
    persist()
  }

  function toggleStar(id) {
    const project = projects.value.find((item) => item.id === id)
    if (project) {
      project.starred = !project.starred
      persist()
    }
  }

  return { projects, createProject, toggleStar }
})
