import { createRouter, createWebHistory, useRouter } from 'vue-router'
import Juri from './components/Juri.vue';
import Home from './components/Home.vue';
import Rank from './components/Rank.vue';
import Home2 from './components/Home2.vue';
import Monitor from './components/Monitor.vue';
import JuriAtas from './components/JuriAtas.vue';
import Judge from './components/Judge.vue';

const routes = [
    {path: "/", redirect: "/home"},
    {path: "/home", name: "home", component: Home2},
    {path: "/turnamen", name:"turnamen", component: Home},
    {path: "/turnamen/:id", name:"juriSelections", component: Juri, props: true},
    {path: "/turnamen/juri/:juriId", name:"juriBawah", component: Judge},
    {path: "/turnamen/juri-atas", name:"juriAtas", component: JuriAtas},
    {path: "/turnamen/rank", name:"rank", component: Rank},
    {path: "/monitor", name:"monitor", component: Monitor},
]

const router = createRouter(
    {
        history: createWebHistory(),
        routes,
    }
)

export default router;