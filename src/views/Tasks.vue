<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <v-card elevation="2">
          <v-card-title class="d-flex align-center justify-space-between pa-4">
            <div>
              <v-icon icon="mdi-format-list-checkbox" class="mr-2" />
              <span class="text-h6">Мои задачи</span>
            </div>
            <v-btn color="primary" variant="flat" prepend-icon="mdi-plus" @click="openTaskDialog">
              Добавить задачу
            </v-btn>
          </v-card-title>
          
          <v-divider></v-divider>
          
          <v-list lines="two">
            <v-list-item 
              v-for="task in tasks" 
              :key="task.id"
              :class="{ 'completed-task': task.completed }"
              class="task-item"
            >
              <template v-slot:prepend>
                <v-checkbox 
                  :model-value="task.completed"
                  :color="task.priority === 'high' ? 'error' : 'primary'"
                  hide-details
                  @change="toggleTask(task.id)"
                />
              </template>
              
              <v-list-item-title :class="{ 'text-decoration-line-through': task.completed }" class="font-weight-medium">
                {{ task.title }}
              </v-list-item-title>
              
              <v-list-item-subtitle>
                <div class="d-flex align-center mt-1">
                  <v-chip :color="getPriorityColor(task.priority)" size="small" class="mr-2">
                    {{ getPriorityText(task.priority) }}
                  </v-chip>
                  <span class="text-caption">
                    <v-icon icon="mdi-calendar" size="12" class="mr-1" />
                    {{ task.dueDate }}
                  </span>
                </div>
              </v-list-item-subtitle>
              
              <template v-slot:append>
                <v-btn icon variant="text" size="small" @click="deleteTask(task.id)">
                  <v-icon icon="mdi-delete" size="18" />
                </v-btn>
              </template>
            </v-list-item>
          </v-list>
          
          <v-card-actions v-if="tasks.length === 0" class="justify-center pa-4">
            <div class="text-center text-grey">
              <v-icon icon="mdi-check-all" size="48" />
              <div class="mt-2">Нет активных задач</div>
              <v-btn color="primary" variant="text" class="mt-2" @click="openTaskDialog">
                Создать задачу
              </v-btn>
            </div>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Task Creation Dialog -->
    <v-dialog v-model="dialog" max-width="500px">
      <v-card>
        <v-card-title class="bg-primary pa-4">
          <span class="text-h6">Создать новую задачу</span>
          <v-spacer></v-spacer>
          <v-btn icon variant="text" @click="dialog = false">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>
        
        <v-card-text class="pa-4">
          <v-text-field
            v-model="newTask.title"
            label="Название задачи"
            variant="outlined"
            :rules="[v => !!v || 'Название обязательно']"
          />
          
          <v-select
            v-model="newTask.priority"
            label="Приоритет"
            :items="priorityOptions"
            variant="outlined"
          />
          
          <v-text-field
            v-model="newTask.dueDate"
            label="Срок выполнения"
            type="date"
            variant="outlined"
          />
        </v-card-text>
        
        <v-card-actions class="pa-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" @click="dialog = false">Отмена</v-btn>
          <v-btn color="primary" @click="addTask">Создать</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const tasks = computed(() => store.getters['tasks/allTasks'])

const dialog = ref(false)

const newTask = ref({
  title: '',
  priority: 'medium',
  dueDate: ''
})

const priorityOptions = [
  { title: 'Высокий', value: 'high' },
  { title: 'Средний', value: 'medium' },
  { title: 'Низкий', value: 'low' }
]

const getPriorityColor = (priority) => {
  const colors = { high: 'error', medium: 'warning', low: 'success' }
  return colors[priority]
}

const getPriorityText = (priority) => {
  const texts = { high: 'Высокий', medium: 'Средний', low: 'Низкий' }
  return texts[priority]
}

const toggleTask = (taskId) => {
  store.dispatch('tasks/toggleTask', taskId)
}

const deleteTask = (taskId) => {
  store.dispatch('tasks/deleteTask', taskId)
}

const openTaskDialog = () => {
  newTask.value = { title: '', priority: 'medium', dueDate: '' }
  dialog.value = true
}

const addTask = () => {
  if (!newTask.value.title) return
  
  const task = {
    id: Date.now(),
    title: newTask.value.title,
    completed: false,
    priority: newTask.value.priority,
    dueDate: newTask.value.dueDate || new Date().toISOString().split('T')[0]
  }
  
  store.dispatch('tasks/addTask', task)
  dialog.value = false
}
</script>

<style scoped>
.task-item {
  transition: background-color 0.2s ease;
}

.task-item:hover {
  background-color: rgba(var(--v-theme-primary), 0.05);
}

.completed-task {
  opacity: 0.7;
}

:deep(.v-list-item__prepend) {
  margin-right: 16px;
}

:deep(.v-chip) {
  font-size: 11px;
}
</style>