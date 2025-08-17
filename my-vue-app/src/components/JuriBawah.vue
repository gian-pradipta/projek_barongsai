<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router';
import useJuri from '../composables/useJuri';
import { io } from "socket.io-client"
import usePenilaian from '../composables/usePenilaian';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';

const route = useRoute();
const namaJuri = ref("")
const juriId = route.params.juriId;
const { getJuri } = useJuri()
const { updatePenilaian, getPenilaianTimByJuri, penilaianTimByJuri } = usePenilaian()
const { getCurrStatus, getTurnamenInfo, t_nama,curr_tim_id, curr_turnamen_id, curr_tims } = useTurnamenAndTim()

const sopanSantun = ref(0);
const judulAlur  =  ref(0);
const bentuk = ref(0) 
const ekspresi = ref(0);
const musik = ref(0) 
const tradisional =  ref(0);
const komposisi = ref(0);
const hasilPermainan = ref(0) 
const keterampilan = ref(0) 
const seragam =  ref(0);
const deduksi =  ref(0);
const final_score = ref(0);
const URL = import.meta.env.VITE_URL;
const socket = io(URL)
const isLocked = computed(() => penilaianTimByJuri.value.locked ?? true);

const loadAllData = async () => {
    (await getCurrStatus());
    getTurnamenInfo(curr_turnamen_id.value);
    (await getPenilaianTimByJuri(curr_turnamen_id.value, juriId, curr_tims.value[curr_tim_id.value]));
}

onMounted(async () => {
    socket.on('connect', async () => {
        console.log('Connected:', socket.id);
        socket.emit('messageG', 'Hello from Vue!');
        (await loadAllData());
        sopanSantun.value = penilaianTimByJuri.value.sopan_santun
        bentuk.value = penilaianTimByJuri.value.bentuk
        judulAlur.value = penilaianTimByJuri.value.judul_alur
        ekspresi.value = penilaianTimByJuri.value.ekspresi
        musik.value = penilaianTimByJuri.value.musik
        tradisional.value = penilaianTimByJuri.value.tradisional
        komposisi.value = penilaianTimByJuri.value.komposisi
        hasilPermainan.value = penilaianTimByJuri.value.hasil_permainan
        keterampilan.value = penilaianTimByJuri.value.keterampilan
        deduksi.value = penilaianTimByJuri.value.deduksi
        seragam.value = penilaianTimByJuri.value.seragam
        final_score.value = penilaianTimByJuri.value.final_score
    });

    socket.on('refresh:curr_turnamen_status', async () => {
        (await getCurrStatus());
        (await getPenilaianTimByJuri(curr_turnamen_id.value, juriId, curr_tims.value[curr_tim_id.value]));
        sopanSantun.value = penilaianTimByJuri.value.sopan_santun
        bentuk.value = penilaianTimByJuri.value.bentuk
        judulAlur.value = penilaianTimByJuri.value.judul_alur
        ekspresi.value = penilaianTimByJuri.value.ekspresi
        musik.value = penilaianTimByJuri.value.musik
        tradisional.value = penilaianTimByJuri.value.tradisional
        komposisi.value = penilaianTimByJuri.value.komposisi
        hasilPermainan.value = penilaianTimByJuri.value.hasil_permainan
        keterampilan.value = penilaianTimByJuri.value.keterampilan
        deduksi.value = penilaianTimByJuri.value.deduksi
        seragam.value = penilaianTimByJuri.value.seragam
        final_score.value = penilaianTimByJuri.value.final_score
    });

    socket.on('update:penilaian', async () => {
        (await getPenilaianTimByJuri(curr_turnamen_id.value, juriId, curr_tims.value[curr_tim_id.value]));
        deduksi.value = penilaianTimByJuri.value.deduksi
        keterampilan.value = penilaianTimByJuri.value.keterampilan
        final_score.value = penilaianTimByJuri.value.final_score
    })

    socket.on("change", async (msg) => {
        if (msg.change == "toggleLockJudge") {
            (await loadAllData());
        }

        if (["deduksi", "keterampilan"].includes(msg.change)) {
            (await getPenilaianTimByJuri(curr_turnamen_id.value, juriId, curr_tims.value[curr_tim_id.value]));
            keterampilan.value = penilaianTimByJuri.value.keterampilan
            deduksi.value = penilaianTimByJuri.value.deduksi
            final_score.value = penilaianTimByJuri.value.final_score
        }
    })
})

const submit = async () => {
    const form = {
        sopan_santun: sopanSantun.value,
        judul_alur: judulAlur.value,
        bentuk: bentuk.value,
        ekspresi: ekspresi.value,
        musik: musik.value,
        tradisional: tradisional.value,
        komposisi: komposisi.value,
        hasil_permainan: hasilPermainan.value,
        keterampilan: keterampilan.value,
        seragam: seragam.value,
        time: 20,
        kejuaraan_id: curr_turnamen_id.value,
        juri_id: juriId,
        nama_tim: curr_tims.value[curr_tim_id.value]
    }
    for (const key in form) {
        if (form[key] == "") {
            form[key] = 0;
        }
    }
    updatePenilaian(form);
}

onMounted(() => {
    getJuri(juriId).then((data) => {
        namaJuri.value = data.nama;
    });
})

const validateInput = (e) => {
    const data = e.target.value;
    if (data > 1) e.target.value = 1;
    if (data < 0) e.target.value = 0;
}

</script>

<template>
    <div class="root-content">
        <div class="header">
            <p class="big">{{ t_nama.toUpperCase() }}</p>
            <p>Field 1 - {{ namaJuri }}</p>
            <div class="lokasi">
                <p class="big">1 HOO HAP HWEE,</p>
                <p class="big">JOGJAKARTA</p>
            </div>
        </div>
        <table class="scoring-header">
            <tbody>
                <tr>
                    <td>SCORE 1 - 10</td>
                    <td>Nilai - 99.99</td>
                </tr>
            </tbody>
        </table>
        <table class="scoring-content">
            <tbody>
                <tr>
                    <td>
                        01. Supan Santun
                    </td>
                    <td><input @input="(e) => {validateInput(e); sopanSantun = e.target.value; submit()}" type="number" :value="sopanSantun"
                    :disabled="isLocked"
                    ></td>
                </tr>
                <tr>
                    <td>
                        02. Judul Alur
                    </td>
                    <td><input @input="(e) => {validateInput(e); judulAlur = e.target.value; ; submit()}" type="number" :value="judulAlur"
                    :disabled="isLocked"
                    ></td>
                </tr>
                <tr>
                    <td>
                        03. Bentuk
                    </td>
                    <td><input @input="(e) => {validateInput(e); bentuk = e.target.value; ; submit()}" type="number" :value="bentuk"
                    :disabled="isLocked" 
                    ></td>
                </tr>
                <tr>
                    <td>
                        04. Expresi
                    </td>
                    <td><input @input="(e) => {validateInput(e); ekspresi= e.target.value; submit()}" type="number" :value="ekspresi"
                    :disabled="isLocked"     
                    ></td>
                </tr>
                <tr>
                    <td>
                        05. Musik
                    </td>
                    <td><input @input="(e) => {validateInput(e); musik = e.target.value ; submit()}" type="number" :value="musik"
                    :disabled="isLocked"     
                    ></td>
                </tr>
                <tr>
                    <td>
                        06. Tradisional
                    </td>
                    <td><input @input="(e) => {validateInput(e); tradisional = e.target.value ; submit()}" type="number" :value="tradisional"
                    :disabled="isLocked"    
                    ></td>
                </tr>
                <tr>
                    <td>
                        07. Komposisi
                    </td>
                    <td><input @input="(e) => {validateInput(e); komposisi = e.target.value; submit()}" type="number" :value="komposisi"
                    :disabled="isLocked"     
                    ></td>
                </tr>
                <tr>
                    <td>
                        08. Hasil Permainan
                    </td>
                    <td><input @input="(e) => {validateInput(e); hasilPermainan = e.target.value; submit()}" type="number" :value="hasilPermainan"
                    :disabled="isLocked"     
                    ></td>
                </tr>
                <tr>
                    <td>
                        09. Keterampilan (TAOLU atau input)
                    </td>
                    <td>{{ keterampilan }}</td>
                </tr>
                <tr>
                    <td>
                        10. Seragam
                    </td>
                    <td><input @input="(e) => {validateInput(e); seragam = e.target.value; submit()}" type="number" :value="seragam"
                    :disabled="isLocked"
                    ></td>
                </tr>
            </tbody>
        </table>
        <div class="footer">
            <h4>DEDUCTION</h4>
            <h4>{{ deduksi.toPrecision(2) }}</h4>
            <h4>JUDGE SCORE</h4>
            <br>
            <h1 class="big-number">{{ final_score.toPrecision(2) }}</h1>
        </div>
        <br>
    </div>
</template>

<style scoped src="./css/JuriBawah.css">
</style>