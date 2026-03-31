const loadSettings = () => {
  const saved = localStorage.getItem('appSettings')
  if (saved) {
    return JSON.parse(saved)
  }
  return {
    notifications: true,
    theme: 'dark'
  }
}

const saveSettings = (settings) => {
  localStorage.setItem('appSettings', JSON.stringify(settings))
}

export default {
  namespaced: true,
  
  state: () => loadSettings(),
  
  getters: {
    notificationsEnabled: (state) => state.notifications,
    currentTheme: (state) => state.theme
  },
  
  mutations: {
    SET_NOTIFICATIONS(state, value) {
      state.notifications = value
      saveSettings(state)
    },
    SET_THEME(state, value) {
      state.theme = value
      saveSettings(state)
    }
  },
  
  actions: {
    toggleNotifications({ commit, state }) {
      commit('SET_NOTIFICATIONS', !state.notifications)
    },
    setTheme({ commit }, theme) {
      commit('SET_THEME', theme)
    }
  }
}