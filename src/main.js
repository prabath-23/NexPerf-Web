import { createApp } from 'vue'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource-variable/inter/index.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import App from './App.vue'
import { reveal } from './reveal.js'
import './styles.css'

createApp(App).directive('reveal', reveal).mount('#app')
