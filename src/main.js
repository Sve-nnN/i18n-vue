import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import PrimeVue from "primevue/config"
import Material from "@primeuix/themes/material"
import "primeicons/primeicons.css"

import  {Button, Card, InputText, Image, Menu, Menubar} from "primevue"
import i18n from "./i18n.js";


createApp(App)
    .use(i18n)
    .use(PrimeVue, {ripple:true, theme:{preset:Material}})
    .component("pv-button", Button)
    .component("pv-card", Card)
    .mount('#app')
