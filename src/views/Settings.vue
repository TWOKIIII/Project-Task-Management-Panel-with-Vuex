<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <v-card elevation="2">
          <v-card-title class="pa-4">
            <v-icon icon="mdi-cog" class="mr-2" />
            <span class="text-h6">Настройки</span>
          </v-card-title>
          <v-divider></v-divider>
          <v-card-text class="pa-4">
            <v-list>
              <v-list-item>
                <v-list-item-title>Уведомления</v-list-item-title>
                <v-list-item-subtitle>Получать уведомления о действиях с задачами</v-list-item-subtitle>
                <template v-slot:append>
                  <v-switch 
                    :model-value="notificationsEnabled" 
                    color="primary" 
                    @update:model-value="toggleNotifications"
                  ></v-switch>
                </template>
              </v-list-item>
            </v-list>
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
const notificationsEnabled = computed(() => store.getters['settings/notificationsEnabled'])

const toggleNotifications = () => {
  store.dispatch('settings/toggleNotifications')
  if (store.getters['settings/notificationsEnabled']) {
    window.dispatchEvent(new CustomEvent('show-snackbar', {
      detail: { text: 'Уведомления включены', color: 'success' }
    }))
  }
}
</script>