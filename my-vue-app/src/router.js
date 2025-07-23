import { createRouter, createWebHistory } from 'vue-router'
import Summary from './components/Summary.vue';
import JuriBawah from './components/JuriBawah.vue';

const routes = [
    {path: "/", name:"home", component: Summary},
    {path: "/juri-bawah", name:"juri-bawah", component: JuriBawah},
]

const router = createRouter(
    {
        history: createWebHistory(),
        routes,
    }
)

export default router;