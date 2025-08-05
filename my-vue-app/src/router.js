import { createRouter, createWebHistory, useRouter } from 'vue-router'
import Summary from './components/Summary.vue';
import JuriBawah from './components/JuriBawah.vue';
import Juri from './components/Juri.vue';
import Home from './components/Home.vue';

const routes = [
    {path: "/", redirect: "/turnamen"},
    {path: "/turnamen", name:"turnamen", component: Home},
    {path: "/turnamen/:id", name:"juriSelections", component: Juri, props: true},
    {path: "/turnamen/juri/:juriId", name:"juriBawah", component: JuriBawah},
    {path: "/turnamen/juri-atas", name:"juriAtas", component: Summary},
]

const router = createRouter(
    {
        history: createWebHistory(),
        routes,
    }
)

export default router;