import { computed, onMounted, ref } from "vue";
import { useTimer } from "./useTimer";
import { useTurnamenAndTim } from "./useTurnamenAndTim";
import usePenilaian from "./usePenilaian";
import useDeduksi from "./useDeduksi";
import { JUDGES_MAP, SCORING_MAP_NAGA, SCORINGS_NAGA } from "../constants/scoring";

export default function useSummaryNaga() {
    const {start, stop, time, m, s} = useTimer()
    const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}`);
    const { setCurrStatus, getTurnamenInfo, t_nama, getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims, start_time } = useTurnamenAndTim()
    const { getPenilaianGroupedByJuri, getPenilaianGroupedByTim, penilaian, penilaianGroupedByTim,patchPenilaian } = usePenilaian()
    const { jumlahHijau, jumlahKuning, jumlahHitam, jumlahMerah, updateDeduksi } = useDeduksi(penilaianGroupedByTim, curr_tim_id, curr_tims, curr_turnamen_id);
    const tId = computed(() => curr_turnamen_id.value)
    const juriAtasInput = ref(0);
    const juriAtasDeduksi = ref(0);
    const scorings = SCORINGS_NAGA;
    const scoringMap = SCORING_MAP_NAGA;
    const juriMap = JUDGES_MAP;
    const timId = computed(() => curr_tims.value[curr_tim_id.value]);

    const shouldContinueTimer = computed(() => {
        if (isNaN(Number(start_time.value))) return false;
        return start_time.value > -1;
    });

    const continueTimerIfShould = () => {
        if (shouldContinueTimer.value) start(start_time.value);
    }

    const startTimerByUser = async () => {
        const timIdx = curr_tim_id.value;
        const turnamenId = curr_turnamen_id.value;
        const startTime = Date.now();
        start(startTime);
        (await setCurrStatus(turnamenId, timIdx, undefined, startTime));
        return startTime;
    }

    const loadAllData = async () => {
        (await getCurrStatus());
        getTurnamenInfo(tId.value);
        (await getPenilaianGroupedByTim(tId.value));
        (await getPenilaianGroupedByJuri(tId.value));
    }

    const loadDefaultInputValue = () => {
        juriAtasInput.value = getTheFirstPenilaian()?.tingkat_kesulitan;
        juriAtasDeduksi.value = getTheFirstPenilaian()?.juri_atas_deduksi;
    }

    const validateInput = (e) => {
        let data = e.target.value.replace(/[a-zA-Z]/g, '');
        e.target.value = data;
        if (data > 1) e.target.value = 1;
        if (data < 0) e.target.value = 0;
    }

    const next = async () => {
        let timIdVal = (curr_tim_id.value + 1) % curr_tims.value.length;
        (await setCurrStatus(curr_turnamen_id.value, timIdVal));
        (await loadAllData());
    }

    const prev = async () => {
        const timIdVal = curr_tim_id.value - 1 < 0 ? curr_tims.value.length - 1 : curr_tim_id.value - 1;
        (await setCurrStatus(curr_turnamen_id.value, timIdVal));
        (await loadAllData())
    }

    const submitDeduksi = async (warna) => {
        updateDeduksi(warna, 1);
        (await loadAllData());
    }

    const rmDeduksi = async (warna) => {
        updateDeduksi(warna, -1);
        (await loadAllData());
    }

    const submitJuriAtasInput = async () => {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const i = juriAtasInput.value == "" ? 0.0 : juriAtasInput.value;
        const patch_obj = {
            tingkat_kesulitan : i,
        };  
        (await patchPenilaian({
            turnamenId: turnamenId,
            timId: timId
        }, patch_obj));
        (await loadAllData());
    }

    const submitJuriAtasDeduksi = async () => {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const jad = juriAtasDeduksi.value == "" ? 0 : juriAtasDeduksi.value;
        const patch_obj = {
            juri_atas_deduksi : jad,
        };  
        (await patchPenilaian({
            turnamenId: turnamenId,
            timId: timId
        }, patch_obj));
        (await loadAllData());
    }

    const sendTime = async () => {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const patch_obj = {
            time : timer.value,
        };  
        (await setCurrStatus(turnamenId, curr_tim_id.value));
        (await patchPenilaian({
            turnamenId: turnamenId,
            timId: timId
        }, patch_obj));
        (await loadAllData());
    }

    const toggleLock = async (juriId) => {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const val = penilaian.value.juri?.[juriId].filter(j => j.tim_id == timId)[0].locked;
        const patch_obj = {
            locked: val == 1? 0 : 1
        };
        (await patchPenilaian({
            turnamenId: turnamenId,
            timId: timId,
            juriId: juriId
        }, patch_obj));
        (await loadAllData());
    };

    const getJuriOnPenilaian = (juriId) => {
        const j = penilaian.value.juri?.[juriId];
        if (!j) return undefined;
        return j.find(juri => juri.tim_id == timId.value);
    }

    const getTheFirstPenilaian = () => {
        if (timId.value)
            return penilaianGroupedByTim.value.tim?.[timId.value]?.penilaian[0];
        return undefined;
    }
    
    const getTeamSummary = () => {
        if (typeof timId.value !== 'undefined') {
            return penilaianGroupedByTim.value.tim?.[timId.value];
        }
        return undefined;
    }
    return {
        timer, tId, juriAtasInput, scorings, scoringMap, juriMap, getTheFirstPenilaian, getTeamSummary,
        loadAllData, validateInput, next, prev, submitDeduksi, submitJuriAtasInput, rmDeduksi, sendTime, jumlahHijau, jumlahMerah, t_nama, jumlahHitam, jumlahKuning, penilaianGroupedByTim, penilaian,
        curr_tim_id, curr_tims, curr_turnamen_id, toggleLock, start, setCurrStatus, start_time, stop, time, shouldContinueTimer, startTimerByUser, continueTimerIfShould, timId, getJuriOnPenilaian, juriAtasDeduksi, submitJuriAtasDeduksi, loadDefaultInputValue
    }
}