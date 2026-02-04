<template>
  <ul>
    <TaskItem
      v-for="task in tasks"
      :key="task.id"
      :task="task"
      @toggle="toggleTask"
      @delete="deleteTask"
    />
  </ul>
</template>

<script setup lang="ts">
import type { Task } from '@/interfaces/task.interface'
import TaskItem from './TaskItem.vue'
import { TaskService } from '@/services/task.service'

defineProps<{ tasks: Task[] }>()
const emit = defineEmits(['refresh'])

const toggleTask = async (task: Task) => {
  await TaskService.toggleTask(task.id, !task.done)
  emit('refresh')
}

const deleteTask = async (id: number) => {
  await TaskService.deleteTask(id)
  emit('refresh')
}
</script>
