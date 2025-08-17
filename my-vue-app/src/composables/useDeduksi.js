import { computed, warn, watch } from "vue"
import usePenilaian from "./usePenilaian"

export default function useDeduksi(penilaianGroupedByTim, curr_tim_id, curr_tims, curr_turnamen_id) {
    const { patchPenilaian } = usePenilaian()

    const jumlahKuning = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].kuning)
    const jumlahHijau = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].hijau)
    const jumlahHitam = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].hitam)
    const jumlahMerah = computed(() => penilaianGroupedByTim.value.tim?.[curr_tims.value?.[curr_tim_id.value]]?.penilaian[0].merah)

     async function updateDeduksi(warna, delta) {
        const timId = curr_tims.value[curr_tim_id.value];
        const turnamenId = curr_turnamen_id.value;
        const form = {hijau: warna == "hijau" ? delta : 0 ,kuning:  warna == "kuning" ? delta : 0,hitam: warna == "hitam" ? delta : 0,merah: warna == "merah" ? delta : 0};
        const patch_obj = {
            hijau: jumlahHijau.value + form.hijau,
            merah: jumlahMerah.value + form.merah,
            hitam: jumlahHitam.value + form.hitam,
            kuning: jumlahKuning.value + form.kuning,
        };
        await patchPenilaian({
            turnamenId: turnamenId,
            timId: timId,
        }, patch_obj);
    } 

    return {
        jumlahHijau, jumlahKuning, jumlahMerah, jumlahHitam, updateDeduksi
    }
}