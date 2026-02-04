import api from '@/api/axios'
import type { Task } from '@/interfaces/task.interface'

export const TaskService = {
  async getTasks(): Promise<{ total: number; page: number; pages: number; data: Task[] }> {
    const { data } = await api.get('/tasks')
    return data  // aquí devuelve { total, page, pages, data }
  },

  async createTask(payload: Pick<Task, 'name'>): Promise<Task> {
    const { data } = await api.post('/tasks', payload)
    return data
  },

  async toggleTask(id: number, done: boolean): Promise<Task> {
    const { data } = await api.patch(`/tasks/${id}`, { done })
    return data
  },

  async updateTask(id: number, payload: Pick<Task, 'name'>): Promise<number[] | Task> {
    const { data } = await api.put(`/tasks/${id}`, payload)
    return data
  },

  async deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`)
  },
}
