<script setup>
import { useRoute } from 'vue-router';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import usePenilaian from '../composables/usePenilaian';
import { computed, onMounted, ref, toRaw } from 'vue';
import { io } from "socket.io-client"
import { SCORINGS, SCORINGS_NAGA, JUDGES_MAP } from '../constants/scoring';
import { SCORING_FORM_CONFIG } from '../configs/scoringFormConfig';
const { getCurrStatus, curr_turnamen_tipe, curr_turnamen_id, curr_tims, curr_tim_id, t_nama, getTurnamenInfo } = useTurnamenAndTim();
const { getOnePenilaian, getPenilaianGroupedByTim, patchPenilaian } = usePenilaian();

const useJudgeType = () => {
    const userInputs = ref({});
    const timId = computed(() => curr_tims.value[curr_tim_id.value]);

    const scorings = computed(() => {
        if (!curr_turnamen_tipe.value) return [];
        return curr_turnamen_tipe.value == 'naga'? SCORINGS_NAGA : SCORINGS;
    });

    const scoringConfig = computed(() => {
        if (!curr_turnamen_tipe.value) return {};
        return curr_turnamen_tipe.value == 'naga'? SCORING_FORM_CONFIG["naga"] : SCORING_FORM_CONFIG["normal"];
    });
    return { userInputs, timId, scorings, scoringConfig};
};

const useDataLoader = (scoringConfig, timId, userInputs) => {
    return {
        loadAllData : async () => {
            (await getCurrStatus());
            (await getTurnamenInfo(curr_turnamen_id.value));
            (await getPenilaianGroupedByTim(curr_turnamen_id.value));
        },

        loadAllDefaultValues : async () => {
            for (const score of toRaw(Object.keys(scoringConfig.value.form))) {
                userInputs.value[score] = getOnePenilaian(timId.value, juriId)[score];
            }
        },

        prepareUserInputs : () => {
            userInputs.value = Object.fromEntries(Object.keys(scoringConfig.value.form).map(score => [score, 0]));
        },
    }
}

const useDataSender = (curr_turnamen_id,timId, juriId, userInputs, scoringConfig, socket) => {
    const capInput = (inputName,n) => {
        const conf = scoringConfig.value.form;
        if (!conf) return;
        let min = conf[inputName].min;
        let max = conf[inputName].max;

        if (n < min || n > max) {
            const clamped = Math.max(min, Math.min(n, max));
            return clamped;
        }
        return undefined;
    };

    const sendPenilaian = async () => {
        const conf = scoringConfig.value.form;
        if (!conf) return;
        const keys = Object.keys(conf).filter(key => conf[key].input);
        const patchObj = Object.fromEntries(keys.map(key => [key, userInputs.value[key] == "" ? 0 : userInputs.value[key]]));
        (await patchPenilaian({
            turnamenId: curr_turnamen_id.value,
            timId: timId.value,
            juriId: juriId
        }, patchObj));
        socket.emit("change", {
            change: "penilaian",
            data: {
                data: "data"
            },
        });
    };

    return {
        sendPenilaian, capInput
    };
}

const URL = import.meta.env.VITE_URL;
const socket = io(URL);

const juriId = useRoute().params.juriId;
const { userInputs, timId, scoringConfig } = useJudgeType();
const { loadAllData, loadAllDefaultValues, prepareUserInputs } = useDataLoader(scoringConfig, timId, userInputs);
const { sendPenilaian, capInput } = useDataSender(curr_turnamen_id, timId, juriId, userInputs, scoringConfig, socket);

const submit = async () => {
    (await sendPenilaian());
    (await loadAllData());
}

onMounted(() => {
    socket.on('connect', async () => {
        (await loadAllData());
        prepareUserInputs();
        (await loadAllDefaultValues());
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await loadAllData());
    });

    socket.on("change", async (msg) => {
        if (msg.change == "toggleLockJudge") {
            (await loadAllData());
        }
        if (["deduksi", "keterampilan", "juri_atas_input"].includes(msg.change)) {
            (await loadAllData());
            prepareUserInputs();
            (await loadAllDefaultValues());
        }
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await loadAllData());
        prepareUserInputs();
        (await loadAllDefaultValues());
    });
});

</script>
<template>
    <div style="font-family:'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif; min-height: 100vh; min-width: 100vw; background-color: aqua;">
        <div style="padding: 0.5em; text-align: center; background-color: white ;border: 1px solid black; display: flex;">
            <div style="width: 40%; text-align: left;">
                <img src="../assets/logo.png" style="width: 5em;" alt="">
            </div>
            <div>
                <div style="font-size: 3em; font-style: italic;">
                    {{ t_nama.toUpperCase() }} 
                </div>
                <div style="font-size: 2em; font-style: italic;">
                    {{ getOnePenilaian(timId, juriId)?.tim_nama.toUpperCase() }}
                </div>
                <div style="font-size: 1em;">
                    {{ JUDGES_MAP[juriId] }}
                </div>
            </div>
        </div>
        <div style="display: flex; justify-content: space-around; background-color: cyan; padding-top: 2em;">
            <div style="display: flex; justify-content: center;">
                <div>
                    <div v-for="value, name, i in userInputs"
                    :key="name"
                    style="display: flex;">
                        <div 
                            style="padding: 0.5em 2.5em; min-width: 75%; background-color: aqua; border-collapse: collapse;"
                            :style="i % 2 == 0 ? {backgroundColor: 'darkblue', color:'white'} : {}"
                        >{{ scoringConfig.form[name]?.title }}</div>
                        <div 
                            style="width: 70%; display: flex; justify-content: center; align-items: center; border: 1px solid aqua; padding: 0em 0em;"
                            :style="i % 2 != 0 ? {border:'3px solid aqua'} : {border: '3px solid darkblue'}"
                            >
                            <input type="number"
                                :value="value"
                                style="width: 100%; text-align: center; font-weight: bold; height: 100%;"
                                :disabled="!scoringConfig.form[name]?.input || getOnePenilaian(timId, juriId)?.locked"
                                @input="e => {
                                    const newVal = capInput(name, e.target.value);
                                    if (typeof newVal !== 'undefined') {
                                        e.target.value = newVal;
                                    }
                                    userInputs[name] = e.target.value;
                                    submit();
                                }"
                            >
                        </div>
                    </div>
                </div>
            </div>
            <div>
                <div style="margin-bottom: 1em;">
                    <div style="text-align: center; font-size: 1.5em;">SCORE</div>
                    <div style="text-align: center; font-size: 3.5em;">{{ getOnePenilaian(timId, juriId)?.sum.toFixed(2) }}</div>
                </div>
                <div style="margin-bottom: 1em;">
                    <div style="text-align: center; font-size: 1.5em;">DEDUCTION</div>
                    <div style="text-align: center; font-size: 3.5em; color: red;">{{ getOnePenilaian(timId, juriId)?.deduksi.toFixed(2) }}</div>
                </div>
                <div>
                    <div style="text-align: center; font-size: 1.5em;">JUDGE SCORE</div>
                    <div style="text-align: center; font-size: 5em;">{{ getOnePenilaian(timId, juriId)?.final_score.toFixed(2) }}</div>
                </div>
            </div>
        </div>
    </div>
</template>