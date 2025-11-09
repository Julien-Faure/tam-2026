import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as directives from 'vuetify/directives'

import "@mdi/font/css/materialdesignicons.css";
//

import {
    VBtn,
    VCard,
    VChip,
    VDialog,
    VIcon,
    VListGroup, VListItem,
    VMenu,
    VTab,
    VTabs,
    VTabsWindow, VTabsWindowItem,
    VSnackbar,
    VFab,
    VOverlay,
} from "vuetify/components";

const vuetify = createVuetify({
    components: {
        VIcon,
        VChip,
        VDialog,
        VMenu,
        VTabs,
        VTab,
        VCard,
        VTabsWindow,
        VTabsWindowItem,
        VListGroup,
        VListItem,
        VBtn,
        VSnackbar,
        VFab,
        VOverlay
    },
    directives,
});

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
