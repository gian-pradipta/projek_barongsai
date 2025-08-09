<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useTimer } from '../composables/useTimer';
import { io } from 'socket.io-client';
import { useRouter } from 'vue-router';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import usePenilaian from '../composables/usePenilaian';

const {start, stop, ms, m, s} = useTimer()
const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}:${String(Math.floor(ms.value/10)).padStart(2, "0")}`);
const { setCurrStatus, getTurnamenInfo, t_nama, getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims  } = useTurnamenAndTim()
const { getPenilaianGroupedByJuri, getPenilaianGroupedByTim, penilaian, penilaianGroupedByTim,updateDeduksi, updateKeterampilan, removeDeduksi } = usePenilaian()
const scorings = ["sopan_santun", "judul_alur", "bentuk", "ekspresi", "musik", "tradisional", "komposisi", "hasil_permainan", "keterampilan", "seragam", "deduksi","final_score"]
const tId = computed(() => curr_turnamen_id.value)
const keterampilan = ref(0)
const scoringMap = {
    sopan_santun: "SOPAN SANTUN",
    judul_alur: "JUDUL ALUR",
    bentuk: "BENTUK",
    ekspresi: "EKSPRESI",
    musik: "MUSIK",
    tradisional: "TRADISIONAL",
    komposisi: "KOMPOSISI",
    hasil_permainan: "HASIL PERMAINAN",
    keterampilan: "TAOLU MOVEMENT",
    seragam: "SERAGAM",
    deduksi: "DEDUKSI",
    final_score: "TOTAL SCORE"
}

const juriMap = {
    1:  "JUDGE 1",
    2:  "JUDGE 2",
    3:  "JUDGE 3",
    4:  "JUDGE 4",
    5:  "JUDGE 5",
    6: "JUGDE 6",
    7: "JUGDE 7",
    8: "JUGDE 8",
    9: "JUGDE 9"
}

const jumlahKuning = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].kuning)
const jumlahHijau = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].hijau)
const jumlahHitam = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].hitam)
const jumlahMerah = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].merah)

const URL = import.meta.env.VITE_URL;
const socket = io(URL)
onMounted( async () => {
    socket.on('connect', async () => {
        console.log('Connected:', socket.id);
        (await getCurrStatus());
        getTurnamenInfo(tId.value);
        (await getPenilaianGroupedByTim(tId.value));
        (await getPenilaianGroupedByJuri(tId.value));
        keterampilan.value = penilaianGroupedByTim.value.tim?.[curr_tims.value[curr_tim_id.value]].penilaian[0].keterampilan;
    });
    socket.on('update:penilaian', (msg) => {
        getPenilaianGroupedByTim(tId.value);
        getPenilaianGroupedByJuri(tId.value);
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await getCurrStatus());
        getTurnamenInfo(tId.value);
        (await getPenilaianGroupedByTim(tId.value));
        (await getPenilaianGroupedByJuri(tId.value));
        keterampilan.value = penilaianGroupedByTim.value.tim?.[curr_tims.value[curr_tim_id.value]].penilaian[0].keterampilan;
    })
})

const validateInput = (e) => {
    const data = e.target.value;
    if (data === "") return
    if (data > 10) e.target.value = 10;
    if (data < 0) e.target.value = 0;
}

const next = async () => {
    let timIdVal = (curr_tim_id.value + 1) % curr_tims.value.length;
    (await setCurrStatus(curr_turnamen_id.value, timIdVal));
    (await getCurrStatus());
    getTurnamenInfo(tId.value)
    getPenilaianGroupedByTim(tId.value)
    getPenilaianGroupedByJuri(tId.value)
}

const prev = async () => {
    const timIdVal = curr_tim_id.value - 1 < 0 ? curr_tims.value.length - 1 : curr_tim_id.value - 1;
    (await setCurrStatus(curr_turnamen_id.value, timIdVal));
    (await getCurrStatus());
    getTurnamenInfo(tId.value)
    getPenilaianGroupedByTim(tId.value)
    getPenilaianGroupedByJuri(tId.value)
}

const submitDeduksi = async (warna) => {
    (await updateDeduksi(curr_turnamen_id.value, curr_tims.value[curr_tim_id.value], warna));
    getTurnamenInfo(tId.value);
    getPenilaianGroupedByTim(tId.value);
    getPenilaianGroupedByJuri(tId.value);
}

const rmDeduksi = async (warna) => {
    (await removeDeduksi(curr_turnamen_id.value, curr_tims.value[curr_tim_id.value], warna));
    getTurnamenInfo(tId.value);
    getPenilaianGroupedByTim(tId.value);
    getPenilaianGroupedByJuri(tId.value);
}

const submitKeterampilan = async () => {
    const k = keterampilan.value == "" ? 0 : keterampilan.value;
    (await updateKeterampilan(curr_turnamen_id.value, curr_tims.value[curr_tim_id.value], k));
    getTurnamenInfo(tId.value);
    getPenilaianGroupedByTim(tId.value);
    getPenilaianGroupedByJuri(tId.value);
}

const router  = useRouter()
const toRanking = () => {
    router.push({
        name: "rank",
    })
}

</script>

<template>
    <div class="body">
    <div class="header">
        <p>{{ t_nama.toUpperCase() }}</p>
        <p>BARONGSAI TRADISIONAL - KOTA JOGJA</p>
    </div>
    <div class="scoring">
        <table>
            <tr>
                <td v-if="penilaianGroupedByTim.tim && curr_tims && curr_tim_id !== undefined" style="background-color: darkblue; color: yellow;">{{ penilaianGroupedByTim.tim[curr_tims[curr_tim_id]]?.penilaian[0].tim_nama.toUpperCase() }}</td>
                <td v-for="(j, i) in penilaian.juri">{{ juriMap[i] }}</td>
            </tr>
            <tr v-for="scoring in scorings">
                <td :style="scoring == 'final_score' ?  {color: 'yellow', backgroundColor:'darkblue'} : {}">{{ scoringMap[scoring] }}</td>
                <td :class="scoring" v-for="(j, i) in penilaian.juri">{{ Math.floor(j[curr_tim_id][scoring] * 100) / 100 }}</td>
            </tr>
        </table>
    </div>
    <div class="scoring-options">
        <div class="taolu-and-deduction">
            <p>TAOLU MOVEMENT</p>
            <input type="number" class="taolu-input" :value="keterampilan" @input="(e) => {validateInput(e); keterampilan = e.target.value; submitKeterampilan(e.target.value);}" >
            <p>DEDUCTION</p>
            <div class="deduction-options">
                <div style="cursor: pointer;" @dblclick="submitDeduksi('hijau')"></div>
                <div style="cursor: pointer;" @dblclick="submitDeduksi('kuning')"></div>
                <div style="cursor: pointer;" @dblclick="submitDeduksi('hitam')"></div>
                <div style="cursor: pointer;" @dblclick="submitDeduksi('merah')"></div>
            </div>
            <div style="display: flex; min-width: 200px; max-width: 300px;">
                <div style="background-color: green; cursor: pointer;" class="button-deduction" v-for="h in jumlahHijau" @click="rmDeduksi('hijau')">
                </div>
                <div style="background-color: yellow; cursor: pointer;" class="button-deduction" v-for="h in jumlahKuning" @click="rmDeduksi('kuning')">
                </div>
                <div style="background-color: black; cursor: pointer;" class="button-deduction" v-for="h in jumlahHitam"  @click="rmDeduksi('hitam')">
                </div>
                <div style="background-color: red; cursor: pointer;" class="button-deduction" v-for="h in jumlahMerah"  @click="rmDeduksi('merah')">
                </div>
            </div>
        </div>
        <div class="time-and-average">
            <table>
                <tr><td>TIME: {{ timer }}</td></tr>
                <tr>
                    <td>
                        &nbsp;
                    </td>
                </tr>
                <tr><td colspan="2">AVERAGE</td></tr>
                <tr><td>MIDDLE</td>
                    <td rowspan="2" class="average-score">
                        <span v-if="penilaianGroupedByTim.tim && curr_tims && curr_tim_id !== undefined">
                        {{ (Math.floor(penilaianGroupedByTim.tim[curr_tims[curr_tim_id]]?.average_middle_three * 100) / 100).toFixed(2) }}
                        </span>
                        <span v-else>0.0</span>
                    </td>
                </tr>
                <tr><td>THREE</td></tr>
            </table>
        </div>
        <div class="misc-container">
            <div class="scoring-status-container">
                <div class="current-placing">
                    <p>CURRENT PLACING</p>
                    <p>{{ penilaianGroupedByTim.tim?.[curr_tims?.[curr_tim_id]]?.rank  }}</p>
                </div>
                <div class="final-scoring">
                    <p>FINAL SCORE</p>
                    <p>
                        <span v-if="penilaianGroupedByTim.tim && curr_tims && curr_tim_id !== undefined">
                        {{ (Math.floor(penilaianGroupedByTim.tim[curr_tims[curr_tim_id]]?.average_middle_three * 100) / 100).toFixed(2) }}
                        </span>
                        <span v-else>0.0</span>
                    </p>
                </div>
            </div>
            <div class="action-buttons">
                <div @click="start" style="cursor: pointer;">START</div>
                <div @click="stop" style="cursor: pointer;">STOP</div>
                <div @click="toRanking" style="cursor: pointer;">SUBMIT</div>
                <div @click="next" style="cursor: pointer;">NEXT</div>
                <div @click="prev" style="cursor: pointer;">PREV</div>
            </div>
        </div>
    </div>
    </div>
</template>

<style scoped src="../components/css/Summary.css">

</style>
