<template>
  <v-list-item :class="{ done: task.completed }">
  <div class="flex-1">{{ task.name }}</div>  <!-- mostrar "name" -->
<v-btn small @click="$emit('toggle', task)">
  {{ task.done ? 'Pendiente' : 'Finalizada' }}
</v-btn>
    <v-btn small color="red" @click="$emit('delete', task.id)">
      <v-icon>mdi-delete</v-icon>
    </v-btn>
  </v-list-item>
</template>

<script setup lang="ts">
import type { Task } from '@/interfaces/task.interface'
defineProps<{ task: Task }>()
</script>

<style scoped>
.done {
  text-decoration: line-through;
  color: gray;
}
</style>
