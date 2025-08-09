<script setup>
import { onMounted } from 'vue';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { useRouter } from 'vue-router';
import usePenilaian from '../composables/usePenilaian';

const { getCurrStatus, tims,curr_tim_id, curr_tims, curr_turnamen_id, getTurnamenInfo, t_nama } = useTurnamenAndTim()
const router = useRouter()
const { getPenilaianGroupedByJuri, penilaian } = usePenilaian()

onMounted(async () => {
    (await getCurrStatus())
    getTurnamenInfo(curr_turnamen_id.value)
    getPenilaianGroupedByJuri(curr_turnamen_id.value)
})

const goToJuriAtas = () => {
    router.push({
        name: "juriAtas",
    })
}

const goToJuriBawah = (juriId) => {
  router.push({
    name: "juriBawah",
    params: {
      juriId : juriId
    }
  })
}

const goToGantiTurnamen = () => {
  router.push({
    name: "turnamen",
  })
}
</script>

<template>
<div class="body">
    <div class="header">
        <h1>Current Tournament</h1>
    </div>
    <div class="content">
        <div class="card-button" @click="toPickJudge">
            <h1>{{ t_nama.toUpperCase() }}</h1>
        </div>
        <br>
        <table class="table-team">
            <tr>
                <th>NO</th>
                <th>TEAM</th>
            </tr>
            <tr v-for="(tim,i) in tims">
                <td>{{ i+1 }}</td>
                <td>{{ tim.t_nama.toUpperCase() }}</td>
            </tr>
        </table>
        <br>
        <div style="display: flex; justify-content: center; border: 1px solid white; height: 200px; flex-direction: column; flex-wrap: wrap;">
                <div class="card-small-button" @click="goToJuriAtas">
                    Juri Atas
                </div>
                <div v-for="(j, i) in penilaian.juri" @click="goToJuriBawah(j[0]?.juri_id)" class="card-small-button">
                {{ j[0]?.juri_nama }}
                </div>
        </div>
    </div>
    <br>
    <div class="options">
        <div class="card-button" @click="goToGantiTurnamen">Ganti/Tambah Turnamen</div>
    </div>
</div>
</template>

<style scoped>
    .body {
        background-color: darkblue;
        min-height: 100vh;
        color: white;
        font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
    }

    .header {
        height: 5em;
    }

    .body {
        display: flex;
        align-items: center;
        flex-direction: column;
    }

    .content {
        min-height: 20vh;
    }

    .card-button {
        padding: 1em;
        border-radius: 10px;
        border: 1px solid darkblue;
        background-color: white;
        color: darkblue;
        cursor: pointer;
    }

    .card-small-button {
        padding: 0.5em;
        border-radius: 10px;
        border: 1px solid darkblue;
        width: fit-content;
        background-color: white;
        color: darkblue;
        cursor: pointer;
    }

    .options {
        display: flex;
    }

    .table-team {
        border-collapse: collapse;
    }

    .table-team tr th {
        min-width: 15em;
        text-align: left;
    }

    .table-team tr {
        border: 2px solid white;
    }

    .table-team tr th:nth-child(1) {
        min-width: 2em;
        text-align: left;
    }
</style>