import { computed, onMounted, ref } from "vue";
import { useTimer } from "./useTimer";
import { useTurnamenAndTim } from "./useTurnamenAndTim";
import usePenilaian from "./usePenilaian";
import useDeduksi from "./useDeduksi";
import { JUDGES_MAP, SCORING_MAP, SCORING_MAP_NAGA, SCORINGS, SCORINGS_NAGA } from "../constants/scoring";

export default function useSummary(tipeTurnamen) {
    const {start, stop, time, m, s} = useTimer()
    const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}`);
    const { setCurrStatus, getTurnamenInfo, t_nama, getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims, start_time } = useTurnamenAndTim()
    const { getPenilaianGroupedByJuri, getPenilaianGroupedByTim, penilaian, penilaianGroupedByTim,patchPenilaian, getTeamSummary, getOnePenilaian, getPenilaianOnTim } = usePenilaian()
    const { jumlahHijau, jumlahKuning, jumlahHitam, jumlahMerah, updateDeduksi } = useDeduksi(penilaianGroupedByTim, curr_tim_id, curr_tims, curr_turnamen_id);
    const tId = computed(() => curr_turnamen_id.value)
    const juriAtasInput = ref(0);
    const juriAtasDeduksi = ref(0);
    const timId = computed(() => curr_tims.value?.[curr_tim_id.value]);
    const juriMap = JUDGES_MAP;

    // naga or normal
    const scorings = computed(() => tipeTurnamen.value == 'naga'? SCORINGS_NAGA : SCORINGS);
    const scoringMap = computed(() => tipeTurnamen.value == 'naga'? SCORING_MAP_NAGA : SCORING_MAP);
    const juriAtasInputName = computed(() => tipeTurnamen.value == 'naga' ? 'tingkat_kesulitan' : 'keterampilan');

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
        juriAtasInput.value = getPenilaianOnTim(timId.value)?.[0][juriAtasInputName.value];
        juriAtasDeduksi.value = getPenilaianOnTim(timId.value)?.[0].juri_atas_deduksi;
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
        const name = juriAtasInputName.value
        const patch_obj = {
            [name] : i,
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

    const sendTime = async (timer) => {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const patch_obj = {
            time : timer,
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

    return {
        timer, tId, juriAtasInput, scorings, scoringMap, juriMap, getTeamSummary,
        loadAllData, validateInput, next, prev, submitDeduksi, submitJuriAtasInput, rmDeduksi, sendTime, jumlahHijau, jumlahMerah, t_nama, jumlahHitam, jumlahKuning, penilaianGroupedByTim, penilaian,
        curr_tim_id, curr_tims, curr_turnamen_id, toggleLock, start, setCurrStatus, start_time, stop, time, shouldContinueTimer, startTimerByUser, continueTimerIfShould, timId, juriAtasDeduksi, submitJuriAtasDeduksi, loadDefaultInputValue, getOnePenilaian
    }
}