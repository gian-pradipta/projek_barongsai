<script setup>
import { ref } from 'vue'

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

</script>

<template>
    <div class="root-content">
        <div class="header">
            <p class="big">COMPETITION NAME</p>
            <p>Field 1 - Judge 1</p>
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
                    <td><input v-model="sopanSantun" type="text"></td>
                </tr>
                <tr>
                    <td>
                        02. Judul Alur
                    </td>
                    <td><input v-model="judulAlur" type="text"></td>
                </tr>
                <tr>
                    <td>
                        03. Bentuk
                    </td>
                    <td><input v-model="bentuk" type="text"></td>
                </tr>
                <tr>
                    <td>
                        04. Expresi
                    </td>
                    <td><input v-model="ekspresi" type="text"></td>
                </tr>
                <tr>
                    <td>
                        05. Musik
                    </td>
                    <td><input v-model="musik" type="text"></td>
                </tr>
                <tr>
                    <td>
                        06. Tradisional
                    </td>
                    <td><input v-model="tradisional" type="text"></td>
                </tr>
                <tr>
                    <td>
                        07. Komposisi
                    </td>
                    <td><input v-model="komposisi" type="text"></td>
                </tr>
                <tr>
                    <td>
                        08. Hasil Permainan
                    </td>
                    <td><input v-model="hasilPermainan" type="text"></td>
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
                    <td><input v-model="seragam" type="text"></td>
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
            <div class="submit">SUBMIT</div>
        </div>
        <br>
    </div>
</template>

<style scoped src="./css/JuriBawah.css">
</style>