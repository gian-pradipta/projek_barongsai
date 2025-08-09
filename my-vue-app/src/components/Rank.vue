<script setup>
import { computed, onMounted, watch } from 'vue';
import usePenilaian from '../composables/usePenilaian';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { io } from 'socket.io-client';
import { useRouter } from 'vue-router';

const router = useRouter()
const { getPenilaianGroupedByTim, penilaianGroupedByTim } = usePenilaian();
const { getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims } = useTurnamenAndTim()

const URL = import.meta.env.VITE_URL;
const socket = io(URL)
onMounted( async () => {
    socket.on('connect', async () => {
        console.log('Connected:', socket.id);
        (await getCurrStatus());
        (await getPenilaianGroupedByTim(curr_turnamen_id.value));
    });
    socket.on('update:penilaian', (msg) => {
        getPenilaianGroupedByTim(tId.value);
        getPenilaianGroupedByJuri(tId.value);
    });
})

const sortedEntries = computed(() => {
    if (penilaianGroupedByTim.value.tim) {
        return Object.keys(penilaianGroupedByTim.value.tim).map((key) =>
            {
                console.log(key)
                return penilaianGroupedByTim.value.tim[key]
            }
        ).sort((a,b) => {
            return a.rank - b.rank
        })
    }
})

const toTaolu = () => {
    router.push({
        name: "juriAtas"
    })
}

</script>

<template>
    <div class="body">
        <div class="ranking-container">
            <div class="header">
                <h1>NAGA TAOLU BEBAS</h1>
                <h3>Placing</h3>
            </div>
            <table class="table-ranking">
                <tr>
                    <th>RANK</th>
                    <th>NOC</th>
                    <th>TEAM</th>
                    <th>FINAL SCORE</th>
                </tr>
                <tr v-for="entry in sortedEntries">
                    <td>{{ entry.rank }}</td>
                    <td>{{ entry.penilaian[0].noc.toUpperCase() }}</td>
                    <td>{{ entry.penilaian[0].tim_nama.toUpperCase() }}</td>
                    <td>{{  (Math.floor(entry.average_middle_three * 100) / 100).toFixed(2) }}</td>

                </tr>
            </table>
            <div class="juri-atas" @click="toTaolu">JURI ATAS</div>
        </div>
    </div>
</template>

<style scoped>
    .body {
        background-color: darkblue;
        height: 100vh;
        font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
        color: white;
    }
    .ranking-container {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    .table-ranking {
        margin: 2em;
        border-collapse: collapse;
        width: auto;
    }

    .table-ranking tr {
        padding: 0.2em;
        border: 5px solid white;
        text-align: left;
    }

    .table-ranking td {
        padding: 0.2em;
        width: 15em;
        text-align: left;
    }

    .table-ranking td:nth-child(1) {
        padding: 0.2em;
        width: 5em;
        border: 5px solid white;
        text-align: center;
    }

    .table-ranking th {
        padding: 0.2em;
        width: 1em;
        text-align: left;
        color: darkblue;
        background-color: white;
        border: 5px solid white;
    }
    
    .table-ranking th:nth-child(1) {
        text-align: center;
    }

    .juri-atas {
        padding: 0.2em;
        border-radius: 5px;
        background-color: white;
        color: darkblue;
        cursor: pointer;
    }
</style>