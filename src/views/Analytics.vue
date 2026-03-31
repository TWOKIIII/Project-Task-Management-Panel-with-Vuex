<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <v-card elevation="2">
          <v-card-title class="pa-4">
            <v-icon icon="mdi-chart-line" class="mr-2" />
            <span class="text-h6">Аналитика</span>
          </v-card-title>
          <v-divider></v-divider>
          <v-card-text class="pa-4">
            <v-row>
              <v-col cols="12" md="6">
                <v-card variant="outlined" class="pa-4">
                  <div class="text-h6 mb-4">Общая статистика</div>
                  <v-list>
                    <v-list-item>
                      <v-list-item-title>Всего задач</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6">{{ totalTasks }}</span>
                      </template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Выполнено</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6 text-success">{{ completedTasks }}</span>
                      </template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>В работе</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6 text-primary">{{ activeTasks }}</span>
                      </template>
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Процент выполнения</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6">{{ completionRate }}%</span>
                      </template>
                    </v-list-item>
                  </v-list>
                  <v-progress-linear 
                    :model-value="completionRate" 
                    color="success"
                    height="10"
                    rounded
                    class="mt-2"
                  />
                </v-card>
              </v-col>

              <v-col cols="12" md="6">
                <v-card variant="outlined" class="pa-4">
                  <div class="text-h6 mb-4">По приоритетам</div>
                  <v-list>
                    <v-list-item>
                      <v-list-item-title>Высокий</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6 text-error">{{ highPriority }}</span>
                      </template>
                      <v-progress-linear 
                        :model-value="(highPriority / totalTasks) * 100" 
                        color="error"
                        height="6"
                        class="mt-2"
                      />
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Средний</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6 text-warning">{{ mediumPriority }}</span>
                      </template>
                      <v-progress-linear 
                        :model-value="(mediumPriority / totalTasks) * 100" 
                        color="warning"
                        height="6"
                        class="mt-2"
                      />
                    </v-list-item>
                    <v-list-item>
                      <v-list-item-title>Низкий</v-list-item-title>
                      <template v-slot:append>
                        <span class="text-h6 text-success">{{ lowPriority }}</span>
                      </template>
                      <v-progress-linear 
                        :model-value="(lowPriority / totalTasks) * 100" 
                        color="success"
                        height="6"
                        class="mt-2"
                      />
                    </v-list-item>
                  </v-list>
                </v-card>
              </v-col>
            </v-row>

            <v-card variant="outlined" class="pa-4 mt-4">
              <div class="text-h6 mb-4">Продуктивность</div>
              <v-list>
                <v-list-item>
                  <v-list-item-title>Задачи за последние 30 дней</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h6">{{ tasksLastMonth }}</span>
                  </template>
                </v-list-item>
                <v-list-item>
                  <v-list-item-title>Среднее время выполнения</v-list-item-title>
                  <template v-slot:append>
                    <span class="text-h6">~ 5 дней</span>
                  </template>
                </v-list-item>
              </v-list>
            </v-card>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

const tasks = computed(() => store.getters['tasks/allTasks'])
const totalTasks = computed(() => store.getters['tasks/totalCount'])
const completedTasks = computed(() => store.getters['tasks/completedCount'])
const activeTasks = computed(() => store.getters['tasks/activeCount'])
const completionRate = computed(() => store.getters['tasks/completionRate'])
const highPriority = computed(() => store.getters['tasks/highPriorityCount'])
const mediumPriority = computed(() => store.getters['tasks/mediumPriorityCount'])
const lowPriority = computed(() => store.getters['tasks/lowPriorityCount'])

const tasksLastMonth = computed(() => {
  const oneMonthAgo = new Date()
  oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1)
  return tasks.value.filter(t => new Date(t.dueDate) > oneMonthAgo).length
})
</script>