import { ref } from 'vue'
import { defineStore } from 'pinia'
import { type IProject } from '@/models/projects'
import json_project from '@/assets/projects.json' with { type: 'JSON' };

export const useProjectsStore = defineStore('projects', {
  state: () => ({
    projects: ref<IProject[]>(json_project),
  }),
})
