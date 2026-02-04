<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { TaskService } from '@/services/task.service'
import type { Task } from '@/interfaces/task.interface'

const tasks = ref<Task[]>([])
const search = ref('')

const createDialog = ref(false)
const createName = ref('')
const savingCreate = ref(false)

const editDialog = ref(false)
const editName = ref('')
const editItem = ref<Task | null>(null)
const savingEdit = ref(false)

// Cargar tareas
const loadTasks = async () => {
  try {
    const res = await TaskService.getTasks()
    // IMPORTANTE: tomar solo el array de tareas
    tasks.value = Array.isArray(res.data) ? res.data : []
    console.log('Tareas cargadas de API:', tasks.value) // para verificar
  } catch (error) {
    console.error('Error cargando tareas', error)
    tasks.value = []
  }
}

onMounted(loadTasks)

// Crear tarea
const openCreate = () => {
  createName.value = ''
  createDialog.value = true
}

const closeCreate = () => {
  createDialog.value = false
  createName.value = ''
}

const saveCreate = async () => {
  const name = createName.value.trim()
  if (!name) return
  try {
    savingCreate.value = true
    await TaskService.createTask({ name })
    closeCreate()
    await loadTasks()
  } catch (error: any) {
    const status = error?.response?.status
    const data = error?.response?.data
    console.error('Error creando tarea', { status, data, error })
    alert(`No se pudo crear la tarea${status ? ' (HTTP ' + status + ')' : ''}`)
  } finally {
    savingCreate.value = false
  }
}

// Cambiar estado
const toggleTask = async (item: Task) => {
  await TaskService.toggleTask(item.id, !item.done)
  await loadTasks()
}

// Editar tarea
const openEdit = (item: Task) => {
  editItem.value = item
  editName.value = item.name
  editDialog.value = true
}

const closeEdit = () => {
  editDialog.value = false
  editItem.value = null
  editName.value = ''
}

const saveEdit = async () => {
  if (!editItem.value) return
  const name = editName.value.trim()
  if (!name) return
  try {
    savingEdit.value = true
    await TaskService.updateTask(editItem.value.id, { name })
    closeEdit()
    await loadTasks()
  } catch (error: any) {
    const status = error?.response?.status
    const data = error?.response?.data
    console.error('Error actualizando tarea', { status, data, error })
    alert(`No se pudo actualizar la tarea${status ? ' (HTTP ' + status + ')' : ''}`)
  } finally {
    savingEdit.value = false
  }
}

// Borrar tarea
const deleteTask = async (id: number) => {
  if (!confirm('?Desea eliminar esta tarea?')) return
  await TaskService.deleteTask(id)
  await loadTasks()
}
</script>

<template>
  <v-card flat>
    <v-card-title class="d-flex justify-space-between align-center">
      <span class="text-h6">GESTION DE TAREAS</span>
      <v-btn color="primary" @click="openCreate">
        <v-icon left>mdi-plus</v-icon>
        Agregar Tarea
      </v-btn>
    </v-card-title>

    <v-card-text>
      <v-text-field
        v-model="search"
        label="Buscar por nombre..."
        prepend-inner-icon="mdi-magnify"
        dense
        variant="outlined"
        clearable
        class="mb-4"
      />

      <v-data-table
        :items="tasks"
        :headers="[
          { title: 'Nombre', key: 'name' },
          { title: 'Estado', key: 'done' },
          { title: 'Acciones', key: 'actions' }
        ]"
        item-value="id"
        :search="search"
        :items-per-page="5"
        :items-per-page-options="[5, 10, 25]"
        class="elevation-1"
      >
        <template #item.done="{ item }">
          <v-chip :color="(item.raw ?? item).done ? 'green' : 'orange'" dark>
            {{ (item.raw ?? item).done ? 'Finalizada' : 'Pendiente' }}
          </v-chip>
        </template>

        <template #item.actions="{ item }">
          <v-btn
            small
            color="primary"
            class="mr-2"
            @click="toggleTask(item.raw ?? item)"
          >
            Cambiar estado
          </v-btn>
          <v-btn
            small
            color="secondary"
            class="mr-2"
            @click="openEdit(item.raw ?? item)"
          >
            <v-icon left>mdi-pencil</v-icon>
            Editar
          </v-btn>
          <v-btn small color="red" @click="deleteTask((item.raw ?? item).id)">
            <v-icon>mdi-delete</v-icon>
          </v-btn>
        </template>
      </v-data-table>

      <v-dialog v-model="editDialog" max-width="500">
        <v-card>
          <v-form @submit.prevent="saveEdit">
            <v-card-title class="text-h6">Editar tarea</v-card-title>
            <v-card-text>
              <v-text-field
                v-model="editName"
                label="Nombre de la tarea"
                variant="outlined"
                autofocus
                @keyup.enter="saveEdit"
              />
            </v-card-text>
            <v-card-actions class="justify-end">
              <v-btn variant="text" @click="closeEdit">Cancelar</v-btn>
              <v-btn
                color="primary"
                type="submit"
                :loading="savingEdit"
                :disabled="!editName.trim()"
              >
                Guardar
              </v-btn>
            </v-card-actions>
          </v-form>
        </v-card>
      </v-dialog>

      <v-dialog v-model="createDialog" max-width="500">
        <v-card>
          <v-form @submit.prevent="saveCreate">
            <v-card-title class="text-h6">Nueva tarea</v-card-title>
            <v-card-text>
              <v-text-field
                v-model="createName"
                label="Nombre de la tarea"
                variant="outlined"
                autofocus
                @keyup.enter="saveCreate"
              />
            </v-card-text>
            <v-card-actions class="justify-end">
              <v-btn variant="text" @click="closeCreate">Cancelar</v-btn>
              <v-btn
                color="primary"
                type="submit"
                :loading="savingCreate"
                :disabled="!createName.trim()"
              >
                Guardar
              </v-btn>
            </v-card-actions>
          </v-form>
        </v-card>
      </v-dialog>
    </v-card-text>
  </v-card>
</template>
