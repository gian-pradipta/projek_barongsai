<script setup>
import { computed, onMounted, onUnmounted, toRaw } from 'vue';
import usePenilaian from '../composables/usePenilaian';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import useDeduksi from '../composables/useDeduksi';
import { io } from 'socket.io-client';
import { JUDGES_MAP } from '../constants/scoring';

const { getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims, curr_turnamen_tipe } = useTurnamenAndTim();
const { getPenilaianGroupedByTim, penilaianGroupedByTim } = usePenilaian();
const { jumlahHijau, jumlahHitam, jumlahKuning, jumlahMerah } = useDeduksi(penilaianGroupedByTim, curr_tim_id, curr_tims, curr_turnamen_id);
const judges = JUDGES_MAP;
const juriAtasInput = computed(() => {
    return curr_turnamen_tipe.value == 'naga' ? 'tingkat_kesulitan' : 'keterampilan'
});

const loadAllData = async () => {
    (await getCurrStatus());
    (await getPenilaianGroupedByTim(curr_turnamen_id.value));
}

const timId = computed(() => curr_tims.value[curr_tim_id.value]);
const getTheFirstPenilaian = () => {
    if (timId.value)
        return penilaianGroupedByTim.value.tim?.[timId.value]?.penilaian[0];
    return undefined;
}

const getTeamSummary = () => {
    if (timId.value) {
        return penilaianGroupedByTim.value.tim?.[timId.value];
    }
    return undefined;
}

const URL = import.meta.env.VITE_URL;
const socket = io(URL);
onMounted(async () => {
    socket.on("connect", async (msg) => {
        (await loadAllData());
    })

    socket.on("change", async (msg) => {
        if (["deduksi", "keterampilan", "juri_atas_deduksi", "juri_atas_input"].includes(msg.change)) {
            (await loadAllData());
        }
    });
    
    socket.on('update:penilaian', (msg) => {
        loadAllData();
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await loadAllData());
    })
});

const nama_tim = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value[curr_tim_id.value]].penilaian[0]?.tim_nama.toUpperCase());
const current_tim = computed(() => {return [curr_tims.value[curr_tim_id.value]]});
const scores = computed(() => {
    const judgeScores = toRaw(penilaianGroupedByTim.value.tim?.[current_tim.value]?.penilaian);
    if (judgeScores) {
        return judgeScores.map(j => {return {
            juri_id: j.juri_id,
            juri_nama: j.juri_nama,
            sum: j.sum
        }})
    }
});

const middleThreeScores = computed(() => {
    const len = scores.value?.length;
    if (typeof len === 'undefined') {
        return [];
    }
    const arrayOfScores = structuredClone(scores.value);
    arrayOfScores.sort((a, b) => {
        return a.sum - b.sum;
    })
    if (arrayOfScores.length == 5) {
        return arrayOfScores.slice(1,-1)
    } else if (arrayOfScores.length == 7) {
        return arrayOfScores.slice(1,-1)
    } else if (arrayOfScores.length == 9) {
        return arrayOfScores.slice(2,-2)
    }
});

</script>

<template>
    <div class="body" style="background-color: darkblue; color:white; height: 100vh;">
        <h1 class="header">SCORING</h1>
        <h2>TEAM: {{ nama_tim }}</h2>
        <div style="display: flex;">
            <div style="margin-right: 5em;">
                <div>
                    <div style="display: flex; flex-direction: column; align-items: center; width:fit-content; margin-bottom: 1em;">
                        <div style="color: yellow;">
                            OM - OBJECTIVE MOVEMENT
                        </div>
                        <div style="font-size: 2em;">
                        {{ Number((getTeamSummary()?.average_middle_three +  getTheFirstPenilaian()?.deduksi
                         - getTheFirstPenilaian()?.[juriAtasInput]).toFixed(2)) }}
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; width:fit-content; margin-bottom: 1em;">
                        <div style="color: yellow;">
                            TM - TAOLU MOVEMENT
                        </div>
                        <div style="font-size: 2em;">
                        {{ Number(getTheFirstPenilaian()?.[curr_turnamen_tipe == 'naga' ? 'tingkat_kesulitan' : 'keterampilan']).toFixed(2) }}
                        </div>
                    </div>
                    <div style="display: flex; flex-direction: column; align-items: center; width:fit-content; margin-bottom: 1em;">
                        <div style="color: yellow;">
                            QM - QUALITY MOVEMENT
                        </div>
                        <div style="color: red; font-size: 2em;">
                        {{ Number(penilaianGroupedByTim.tim?.[curr_tims[curr_tim_id]]?.penilaian?.[0].deduksi).toFixed(2) }}
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <table>
                    <tr>
                        <td v-for="score in scores" style="padding: 0 1em; text-align: center;">
                            {{ judges[score.juri_id] }}
                        </td>
                    </tr>
                    <tr>
                        <td v-for="score in scores" :style="middleThreeScores.map(s => s.juri_id).includes(score.juri_id) ?  {}: {color:'red'}" style="text-align: centerk;">
                            {{ Number(score.sum - getTheFirstPenilaian()?.[juriAtasInput] ).toFixed(2) }} {{ }}
                        </td>
                    </tr>
                </table>
                <div style="padding-top: 1em;">
                    <div style="color: yellow;">JUDGE DEDUCTION</div>
                    <div style="font-size: 1.5em; color: red;">{{ getTheFirstPenilaian()?.juri_atas_deduksi }}</div>
                </div>
                <div style="display: flex; padding-top: 1em;">
                    <div v-for="i in jumlahHijau" style="border: 1px solid white; border-radius: 100%;width: fit-content; background-color: green; padding: 1em;"></div>
                    <div v-for="i in jumlahKuning" style="border: 1px solid white; border-radius: 100%;width: fit-content; background-color: yellow; padding: 1em"></div>
                    <div v-for="i in jumlahHitam" style="border: 1px solid white; border-radius: 100%;width: fit-content; background-color: black; padding: 1em"></div>
                    <div v-for="i in jumlahMerah" style="border: 1px solid white; border-radius: 100%;width: fit-content; background-color: red; padding: 1em"></div>
                </div>
            </div>
        </div>
        <div style="display: flex; justify-content: space-evenly;">
            <div style="display: flex; width: 12em; align-items: center;flex-direction: row;">
                <div style="width: 1em;">
                    CURRENT PLACING
                </div>
                <div style="margin-left: 1em;font-size: 4em; color:yellow;">
                {{ getTeamSummary()?.rank }}
                </div>
            </div>
            <div style="display: flex; min-width: 15em; align-items: center; flex-direction: row;">
                <div style="width: 1em;">
                    FINAL SCORE
                </div>
                <div style="margin-left: 0.7em;font-size: 4em; color: yellow;">
                {{ getTeamSummary()?.final_score }}
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .body {
        padding: 1em;
        font-size: 1.5em;
        font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
        overflow: auto;
    }

    .header {
        padding: 0.5em;
        text-align: center;
        border-bottom: 2px solid white;
        color: white;
        /* margin-bottom: 1em; */
    }

    table tr td {
        text-align: center;
    }
</style>