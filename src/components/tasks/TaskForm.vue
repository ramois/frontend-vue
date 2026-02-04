<template>
  <form @submit.prevent="addTask">
    <input v-model="title" placeholder="Nueva tarea" required />
    <button>Agregar</button>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { TaskService } from '@/services/task.service'

const title = ref('')

const emit = defineEmits(['created'])

const addTask = async () => {
  if (!title.value.trim()) return
  await TaskService.createTask({ title: title.value })
  title.value = ''
  emit('created')
}
</script>
