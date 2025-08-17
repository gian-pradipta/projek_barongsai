<script setup>
import { computed, onMounted, ref, toRaw } from 'vue';
import Rank from './Rank.vue';
import Scoring from './Scoring.vue';
import { io } from 'socket.io-client';
import { useTimer } from '../composables/useTimer';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import usePenilaian from '../composables/usePenilaian';

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const judul = ref(true);
const scoring = ref(false);
const ranking = ref(false);
const {start, stop, ms, m, s} = useTimer()
const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}`);
const stoppedTime = ref('');
const isStopped = ref(false);
const { getCurrStatus, start_time, getTurnamenInfo, curr_turnamen_id, tims, curr_tims, curr_tim_id} = useTurnamenAndTim();
const tim_nama = computed(() => {
    try {
        return toRaw(tims.value).find(tim => tim.t_id == curr_tims.value[curr_tim_id.value]).t_nama.toUpperCase();
    } catch (e) {
        console.log(e);
        return "-"
    }
});
const { getPenilaianTimByJuri, penilaianTimByJuri } = usePenilaian();

const loadAllData = async () => {
    (await getCurrStatus());
    (await getTurnamenInfo(curr_turnamen_id.value));
    (await getPenilaianTimByJuri(curr_turnamen_id.value, 1, curr_tims.value[curr_tim_id.value]));
}

const URL = import.meta.env.VITE_URL;
const socket = io(URL);
onMounted( async () => {
    socket.on("connect", async (msg) => {
        console.log('Connected:', socket.id);
        (await loadAllData());
        if (start_time.value > 0) start(start_time.value);
    });

    socket.on('message', async (msg) => {
        judul.value = false;
        scoring.value = true;
        ranking.value = false;
        await (sleep(8000));
        judul.value = false;
        scoring.value = false;
        ranking.value = true;
        await (sleep(8000));
        judul.value = true;
        scoring.value = false;
        ranking.value = false;
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await loadAllData());
        if (start_time.value > 0) {
            start(start_time.value);
            isStopped.value = false;
        } else {
            stop(); 
        }
    });

    socket.on('change', (msg) => {
        if (msg.change != 'timer') return;
        if (msg.data.type == "stop") {
            isStopped.value = true;
            stoppedTime.value = msg.data.data;
        }
    })
})

</script>

<template>
    <div v-if="judul" style="height: 100vh; background-color: darkblue;" class="judul">
        <div class="header" style="height: 5em; padding: 0.5em;background-color: red; color: white;">
            <h2>NOW PLAYING</h2>
            <h1>TEAM {{ tim_nama }}</h1>
        </div>
        <div style="background-color: darkblue; color: white; display: flex; flex-direction: column; justify-content: center; align-items: center; margin-top: 5em;">
            <div>
                <img src="../assets/logo.png" alt="" style="height: 15em;">
            </div>
            <h1>PANBRES</h1>
            <h1>JOGJA</h1>
            <div style="font-size: 1.5em;">
                {{ isStopped ?  penilaianTimByJuri.time : timer }}
            </div>
            <!-- <div style="color: yellow; font-size: 2em;">
                LAST TIME: {{ penilaianTimByJuri.time }}
            </div> -->
        </div>
    </div>

    <div v-if="scoring">
        <Scoring></Scoring>
    </div>

    <div v-if="ranking">
        <Rank></Rank>
    </div>
</template>

<style scoped>
    .judul {
        font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
    }
</style>