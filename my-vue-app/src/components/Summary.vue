<script setup>
import { io } from 'socket.io-client';
import { onMounted } from 'vue';

const props = defineProps({
    summary: Object
});

const { getOnePenilaian,juriAtasDeduksi, submitJuriAtasDeduksi, stop, timer, juriAtasInput, scorings, scoringMap, juriMap, loadAllData, validateInput, next, prev, submitDeduksi, submitJuriAtasInput, rmDeduksi, sendTime, jumlahHijau, jumlahMerah, t_nama, jumlahHitam, jumlahKuning, penilaian, toggleLock, time, startTimerByUser, continueTimerIfShould, shouldContinueTimer, getTeamSummary, loadDefaultInputValue, timId} = props.summary;

const URL = import.meta.env.VITE_URL;
const socket = io(URL)

onMounted( async () => {
    socket.on('connect', async () => {
        (await loadAllData());
        (continueTimerIfShould());
        loadDefaultInputValue();
    });

    socket.on('change', (msg) => {
        if (msg.change == 'penilaian') {
            loadAllData();
        }
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await loadAllData());
        loadDefaultInputValue();
    })
})

const onButtonStart = async () => {
    const startTime = await startTimerByUser();
    socket.emit("change", {
        change: "timer",
        data: {
            type: "start",
            data: startTime
        },
    });
}

const onButtonStop = async () => {
    stop();
    (await sendTime(timer.value));
    time.value = 0; 
    socket.emit("change", {
        change: "timer",
        data: {
            type: "stop",
            data: timer.value
        },
    });
}

const onButtonReset = async () => {
    (await sendTime("00:00"));
}

const onButtonSubmit = async () => {
    if (shouldContinueTimer.value) {
        (await onButtonStop());
    }
    socket.emit("message", "HELLO RANKING");
}

const isJuriLocked = (juriId) => {
    const juri = getOnePenilaian(timId.value,juriId);
    if (!juri) return false;
    return juri.locked;
};

const onButtonJudge = async (juriId) => {
    (await toggleLock(juriId));
    socket.emit("change", {
        change: "toggleLockJudge",
        data: juriId
    });
}

const changeDeduksi = async (warna) => {
    (await submitDeduksi(warna));
    socket.emit("change", {
        change: "deduksi",
        data: warna
    });
};

const deleteDeduksi = async (warna) => {
    (await rmDeduksi(warna));
    socket.emit("change", {
        change: "deduksi",
        data: warna
    });
};

const changeJuriAtasInput = async () => {
    (await submitJuriAtasInput());
    socket.emit("change", {
        change: "juri_atas_input",
    });
};

const changeJuriAtasDeduksi = async () => {
    (await submitJuriAtasDeduksi());
    socket.emit("change", {
        change: "juri_atas_deduksi",
    });
};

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
                <td style="background-color: darkblue; color: yellow;">{{ getTeamSummary(timId)?.tim_nama.toUpperCase() }}</td>
                <td 
                    v-for="(_, juriId) in penilaian.juri"
                    style="cursor: pointer;"
                    @click="onButtonJudge(juriId)"
                    :style="isJuriLocked(juriId) ? {opacity: '0.6', color: 'red'} : {}"
                >{{ isJuriLocked(juriId) ? `LOCKED 🔒` : `${juriMap[juriId]}🔓` }}</td>
            </tr>
            <tr v-for="scoring in scorings">
                <td :style="scoring == 'final_score' ?  {color: 'yellow', backgroundColor:'darkblue'} : {}">{{ scoringMap[scoring] }}</td>
                <td :class="scoring" v-for="(_, juriId) in penilaian.juri" :style="isJuriLocked(juriId) ? {color: 'gray'} : {}">
                    {{ getOnePenilaian(timId, juriId)?.[scoring] }}
                </td>
            </tr>
        </table>
    </div>
    <div class="scoring-options">
        <div class="taolu-and-deduction">
            <p>TAOLU MOVEMENT</p>
            <input type="text" class="taolu-input" :value="juriAtasInput" @input="(e) => {validateInput(e); juriAtasInput = e.target.value; changeJuriAtasInput(e.target.value);}" >
            <p>DEDUCTION</p>
            <div class="deduction-options">
                <div style="cursor: pointer;" @dblclick="changeDeduksi('hijau')"></div>
                <div style="cursor: pointer;" @dblclick="changeDeduksi('kuning')"></div>
                <div style="cursor: pointer;" @dblclick="changeDeduksi('hitam')"></div>
                <div style="cursor: pointer;" @dblclick="changeDeduksi('merah')"></div>
            </div>
            <div style="display: flex; min-width: 200px; max-width: 300px;">
                <div style="background-color: green; cursor: pointer;" class="button-deduction" v-for="h in jumlahHijau" @click="deleteDeduksi('hijau')">
                </div>
                <div style="background-color: yellow; cursor: pointer;" class="button-deduction" v-for="h in jumlahKuning" @click="deleteDeduksi('kuning')">
                </div>
                <div style="background-color: black; cursor: pointer;" class="button-deduction" v-for="h in jumlahHitam"  @click="deleteDeduksi('hitam')">
                </div>
                <div style="background-color: red; cursor: pointer;" class="button-deduction" v-for="h in jumlahMerah"  @click="deleteDeduksi('merah')">
                </div>
            </div>
        </div>
        <div class="time-and-average">
            <table>
                <tr>
                    <td>TIME: {{ timer }}</td>
                </tr>
                <tr>
                    <td>
                        LAST TIME: <span style="color: yellow;">{{ getTeamSummary(timId)?.time }}</span>
                        &nbsp;<button @click="onButtonReset">RESET</button>
                    </td>
                </tr>
                <tr>
                    <td style="border-radius: 20px;">
                       JURI DEDUKSI: <input type="text" :value="juriAtasDeduksi" @input="(e) => {validateInput(e); juriAtasDeduksi = e.target.value; changeJuriAtasDeduksi();}">
                    </td>
                </tr>
                <tr>
                    <td>
                        <div style="display: flex; align-items: center;">
                            <div>
                                AVERAGE<br>MIDDLE
                                <br>THREE
                            </div>
                            <div class="average-score">
                                <span>
                                    {{ getTeamSummary(timId)?.average_middle_three }}
                                </span>
                            </div>
                        </div>
                    </td>
                </tr>
            </table>
        </div>
        <div class="misc-container">
            <div class="scoring-status-container">
                <div class="current-placing">
                    <p>CURRENT PLACING</p>
                    <p>{{ getTeamSummary(timId)?.rank }}</p>
                </div>
                <div class="final-scoring">
                    <p>FINAL SCORE</p>
                    <p>
                        <span>
                        {{ getTeamSummary(timId)?.final_score }}
                        </span>
                    </p>
                </div>
            </div>
            <div class="action-buttons">
                <div @click="onButtonStart" style="cursor: pointer;">START</div>
                <div @click="onButtonStop" style="cursor: pointer;">STOP</div>
                <div @click="onButtonSubmit" style="cursor: pointer;">SUBMIT</div>
                <div @click="next" style="cursor: pointer;">NEXT</div>
                <div @click="prev" style="cursor: pointer;">PREV</div>
            </div>
        </div>
    </div>
    </div>
</template>

<style scoped src="../components/css/Summary.css">
</style>
