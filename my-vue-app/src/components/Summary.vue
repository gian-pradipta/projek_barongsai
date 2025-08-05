<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useTimer } from '../composables/useTimer';
import { io } from 'socket.io-client';
import { useRoute } from 'vue-router';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import usePenilaian from '../composables/usePenilaian';

const {start, stop, ms, m, s} = useTimer()
const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}:${String(Math.floor(ms.value/10)).padStart(2, "0")}`);
const { setCurrStatus, getTurnamenInfo, t_nama, getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims  } = useTurnamenAndTim()
const { getPenilaianGroupedByJuri, getPenilaianGroupedByTim, penilaian, penilaianGroupedByTim,updateDeduksi, updateKeterampilan } = usePenilaian()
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

const jumlahKuning = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]].penilaian[0].kuning)
const jumlahHijau = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]].penilaian[0].hijau)
const jumlahHitam = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]].penilaian[0].hitam)
const jumlahMerah = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]].penilaian[0].merah)

const socket = io("http://localhost:3000")
onMounted( async () => {
    (await getCurrStatus());
    getTurnamenInfo(tId.value);
    (await getPenilaianGroupedByTim(tId.value));
    (await getPenilaianGroupedByJuri(tId.value));
    keterampilan.value = penilaianGroupedByTim.value.tim?.[curr_tims.value[curr_tim_id.value]].penilaian[0].keterampilan;
    socket.on('connect', () => {
        console.log('Connected:', socket.id);
    });
    socket.on('update:penilaian', (msg) => {
        getPenilaianGroupedByTim(tId.value);
        getPenilaianGroupedByJuri(tId.value);
    });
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

const submitKeterampilan = async () => {
    const k = keterampilan.value == "" ? 0 : keterampilan.value;
    (await updateKeterampilan(curr_turnamen_id.value, curr_tims.value[curr_tim_id.value], k));
    getTurnamenInfo(tId.value);
    getPenilaianGroupedByTim(tId.value);
    getPenilaianGroupedByJuri(tId.value);
}

</script>

<template>
    <div class="body">
    <div class="header">
        <p>{{ t_nama }}</p>
        <p>BARONGSAI TRADISIONAL - KOTA JOGJA</p>
    </div>
    <div class="scoring">
        <table>
            <tr>
                <td v-if="penilaianGroupedByTim.tim && curr_tims && curr_tim_id !== undefined">{{ penilaianGroupedByTim.tim[curr_tims[curr_tim_id]].penilaian[0].tim_nama }}</td>
                <td v-for="(j, i) in penilaian.juri">{{ juriMap[i] }}</td>
            </tr>
            <tr v-for="scoring in scorings">
                <td>{{ scoringMap[scoring] }}</td>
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
                <div @dblclick="submitDeduksi('hijau')"></div>
                <div @dblclick="submitDeduksi('kuning')"></div>
                <div @dblclick="submitDeduksi('hitam')"></div>
                <div @dblclick="submitDeduksi('merah')"></div>
            </div>
            <div style="display: flex; min-width: 200px; max-width: 300px;">
                <div style="background-color: green;" class="button-deduction" v-for="h in jumlahHijau">
                </div>
                <div style="background-color: yellow;" class="button-deduction" v-for="h in jumlahKuning">
                </div>
                <div style="background-color: black;" class="button-deduction" v-for="h in jumlahHitam">
                </div>
                <div style="background-color: red;" class="button-deduction" v-for="h in jumlahMerah">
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
                        {{ (Math.floor(penilaianGroupedByTim.tim[curr_tims[curr_tim_id]].average_middle_three * 100) / 100).toFixed(2) }}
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
                    <p>{{ penilaianGroupedByTim.tim?.[curr_tims?.[curr_tim_id]].rank  }}</p>
                </div>
                <div class="final-scoring">
                    <p>FINAL SCORE</p>
                    <p>
                        <span v-if="penilaianGroupedByTim.tim && curr_tims && curr_tim_id !== undefined">
                        {{ (Math.floor(penilaianGroupedByTim.tim[curr_tims[curr_tim_id]].average_middle_three * 100) / 100).toFixed(2) }}
                        </span>
                        <span v-else>0.0</span>
                    </p>
                </div>
            </div>
            <div class="action-buttons">
                <div @click="start">START</div>
                <div @click="stop">STOP</div>
                <div>SUBMIT</div>
                <div @click="next">NEXT</div>
                <div @click="prev">PREV</div>
            </div>
        </div>
    </div>
    </div>
</template>

<style scoped src="../components/css/Summary.css">

</style>
