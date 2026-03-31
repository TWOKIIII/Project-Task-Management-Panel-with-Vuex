<template>
  <v-app :theme="currentTheme">
    <v-app-bar app color="primary" elevation="4">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      
      <v-app-bar-title class="text-h5 font-weight-medium" style="cursor: pointer" @click="goToHome">
        <v-icon icon="mdi-view-dashboard" class="mr-2" />
        Управление проектами
      </v-app-bar-title>
      
      <v-spacer></v-spacer>
      
      <v-btn @click="toggleTheme">
        <v-icon left>{{ themeIcon }}</v-icon>
        {{ themeText }}
      </v-btn>
      
      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn icon v-bind="props">
            <v-icon>mdi-account-circle</v-icon>
          </v-btn>
        </template>
        <v-list>
          <v-list-item>
            <v-list-item-title>Глеб Лятохов</v-list-item-title>
            <v-list-item-subtitle>admin@ProManagement.com</v-list-item-subtitle>
          </v-list-item>
          <v-divider></v-divider>
          <v-list-item @click="navigateTo('/settings')">
            <v-list-item-title>Настройки</v-list-item-title>
          </v-list-item>
          <v-list-item>
            <v-list-item-title>Выйти</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list>
        <v-list-item 
          v-for="item in menuItems" 
          :key="item.path"
          :prepend-icon="item.icon"
          :active="currentRoute === item.path"
          @click="navigateTo(item.path)"
        >
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
      
      <template v-slot:append>
        <div class="pa-2">
          <v-btn block color="primary" variant="tonal" prepend-icon="mdi-plus" @click="createNewProject">
            Новый проект
          </v-btn>
        </div>
      </template>
    </v-navigation-drawer>

    <v-main>
      <router-view />
    </v-main>

    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="3000">
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn variant="text" icon @click="snackbar.show = false">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'

const router = useRouter()
const route = useRoute()
const store = useStore()

const currentTheme = computed(() => store.state.settings.theme)

const themeIcon = computed(() => {
  return currentTheme.value === 'dark' ? 'mdi-weather-sunny' : 'mdi-weather-night'
})

const themeText = computed(() => {
  return currentTheme.value === 'dark' ? 'Светлая тема' : 'Темная тема'
})

const toggleTheme = () => {
  const newTheme = currentTheme.value === 'dark' ? 'light' : 'dark'
  store.dispatch('settings/setTheme', newTheme)
}

const drawer = ref(false)
const currentRoute = computed(() => route.path)

const menuItems = [
  { title: 'Дашборд', icon: 'mdi-view-dashboard', path: '/' },
  { title: 'Задачи', icon: 'mdi-format-list-checkbox', path: '/tasks' },
  { title: 'Аналитика', icon: 'mdi-chart-line', path: '/analytics' },
  { title: 'Команда', icon: 'mdi-account-group', path: '/team' },
  { title: 'Настройки', icon: 'mdi-cog', path: '/settings' }
]

const navigateTo = (path) => {
  router.push(path)
  drawer.value = false
}

const goToHome = () => {
  router.push('/')
  drawer.value = false
}

const createNewProject = () => {
  if (store.getters['settings/notificationsEnabled']) {
    window.dispatchEvent(new CustomEvent('show-snackbar', {
      detail: { text: 'Создание нового проекта', color: 'info' }
    }))
  }
}

const snackbar = ref({
  show: false,
  text: '',
  color: 'success'
})

const handleSnackbar = (event) => {
  snackbar.value = { show: true, text: event.detail.text, color: event.detail.color }
}

onMounted(() => {
  window.addEventListener('show-snackbar', handleSnackbar)
})
</script>

<style scoped>
:deep(.v-navigation-drawer) {
  transition: transform 0.2s ease;
}

:deep(.v-list-item--active) {
  background-color: rgba(var(--v-theme-primary), 0.1);
  color: rgb(var(--v-theme-primary));
}

:deep(.v-list-item--active .v-icon) {
  color: rgb(var(--v-theme-primary));
}

:deep(.v-list-item) {
  cursor: pointer;
}

:deep(.v-list-item-title) {
  font-size: 1rem;
  font-weight: 500;
}
</style>