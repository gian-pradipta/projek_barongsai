<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router';
import useJuri from '../composables/useJuri';
import { io } from "socket.io-client"

const route = useRoute();
const namaJuri = ref("")
const juriId = route.params.juriId;
const kejuaraanId = route.params.id

const sopanSantun = ref(0);
const judulAlur  = ref(0);
const bentuk = ref(0);
const ekspresi = ref(0);
const musik = ref(0);
const tradisional = ref(0);
const komposisi = ref(0);
const hasilPermainan = ref(0);
const keterampilan = ref(0);
const seragam = ref(0);
const { addPenilaian, getJuri } = useJuri()
const currentTime = ref("")
const socket = io("http://localhost:3000")

onMounted(() => {
    socket.on('connect', () => {
        console.log('Connected:', socket.id)
        socket.emit('chat message', 'Hello from Vue!')
    })

    socket.on('chat message', (msg) => {
        console.log('Received message:', msg)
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
        kejuaraan_id: kejuaraanId,
        juri_id: juriId,
        nama_tim: "Tim Barongsai Hebat"
    }
    addPenilaian(form);
}

onMounted(() => {
    getJuri(juriId).then((data) => {
        namaJuri.value = data.nama;
    });
})

const validateInput = (e) => {
    const data = e.target.value;
    if (data > 10) e.target.value = 10;
    if (data < 0) e.target.value = 0;
}

</script>

<template>
    <div class="root-content">
        <div class="header">
            <p class="big">COMPETITION NAME</p>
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
                    <td><input @input="(e) => {validateInput(e); sopanSantun = e.target.value;}" type="number" :value="sopanSantun"></td>
                </tr>
                <tr>
                    <td>
                        02. Judul Alur
                    </td>
                    <td><input @input="(e) => {validateInput(e); judulAlur = e.target.value;}" type="number" :value="judulAlur"></td>
                </tr>
                <tr>
                    <td>
                        03. Bentuk
                    </td>
                    <td><input @input="(e) => {validateInput(e); bentuk = e.target.value;}" type="number" :value="bentuk"></td>
                </tr>
                <tr>
                    <td>
                        04. Expresi
                    </td>
                    <td><input @input="(e) => {validateInput(e); ekspresi= e.target.value;}" type="number" :value="ekspresi"></td>
                </tr>
                <tr>
                    <td>
                        05. Musik
                    </td>
                    <td><input @input="(e) => {validateInput(e); musik = e.target.value;}" type="number" :value="musik"></td>
                </tr>
                <tr>
                    <td>
                        06. Tradisional
                    </td>
                    <td><input @input="(e) => {validateInput(e); tradisional = e.target.value;}" type="number" :value="tradisional"></td>
                </tr>
                <tr>
                    <td>
                        07. Komposisi
                    </td>
                    <td><input @input="(e) => {validateInput(e); komposisi = e.target.value;}" type="number" :value="komposisi"></td>
                </tr>
                <tr>
                    <td>
                        08. Hasil Permainan
                    </td>
                    <td><input @input="(e) => {validateInput(e); hasilPermainan = e.target.value;}" type="number" :value="hasilPermainan"></td>
                </tr>
                <tr>
                    <td>
                        09. Keterampilan (TAOLU atau input)
                    </td>
                    <td>0.0</td>
                </tr>
                <tr>
                    <td>
                        10. Seragam
                    </td>
                    <td><input @input="(e) => {validateInput(e); seragam = e.target.value;}" type="number" :value="seragam"></td>
                </tr>
            </tbody>
        </table>
        <div class="footer">
            <h4>DEDUCTION</h4>
            <br>
            <h4>00.00</h4>
            <h4>JUDGE SCORE</h4>
            <br>
            <h1 class="big-number">00.00</h1>
            <div @click="submit" class="submit">SUBMIT</div>
        </div>
        <br>
    </div>
</template>

<style scoped src="./css/JuriBawah.css">
</style>