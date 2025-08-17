<script setup>
import { onMounted, ref, watch } from 'vue';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { useRouter } from 'vue-router';

const { prepareATurnamen, getTurnamen, turnamens, getTurnamenInfo, tims, setCurrStatus } = useTurnamenAndTim()
const namaTurnamen = ref("")
const tipeTurnamen = ref("")
const jumlahTim = ref(5);
const teamNames = ref([])
const jumlahJuri = ref(5)

watch(jumlahTim, (newJumlah) => {
  const newLength = Number(newJumlah)
  teamNames.value.length = newLength
  for (let i = 0; i < newLength; i++) {
    if (teamNames.value[i] === undefined) teamNames.value[i] = {nama: "", noc: ""}
  }
})

onMounted(() => {
    getTurnamen()
    const newLength = Number(jumlahTim.value)
    teamNames.value.length = newLength
    for (let i = 0; i < newLength; i++) {
        if (!teamNames.value[i]) teamNames.value[i] = {nama: "", noc: ""}
    }
    console.log(teamNames.value)
})

const router  = useRouter()
const goToPage = async (turnamenId) => {
    (await getTurnamenInfo(turnamenId));
    const teams = tims.value.map(tim => tim.t_id);
    (await setCurrStatus(turnamenId, 0, teams));
    router.push({
        name: "home",
    })
}

const goHome = () => {
    router.push({
        name: "home",
    })
}

const sumbit = async (e) => {
    const names = teamNames.value.filter(name => {
        return name
    })
    const data = {
        nama: namaTurnamen.value,
        jumlah_juri: Number(jumlahJuri.value),
        tims: teamNames.value.map(tim => tim).filter(tim => tim.nama && tim.noc),
        tipe: tipeTurnamen.value
    };
    (await prepareATurnamen(data));
    getTurnamen();
}

const validateInput = (e) => {
    const data = e.target.value;
    if (data > 10) e.target.value = 10;
    if (data < 0) e.target.value = 0;
}
</script>

<template>
    <div class="body" style="display: flex; justify-content: center;">
        <div>
        <h2>Masukkan Turnamen</h2>
        <input @change="(e) => {namaTurnamen = e.target.value;}" type="text" :value="namaTurnamen" placeholder="NAMA TURNAMEN">
        <input @change="(e) => {tipeTurnamen = e.target.value;}" type="text" :value="tipeTurnamen" placeholder="TIPE TURNAMEN">

        <div class="jumlah-juri">
            <h2>Masukkan Jumlah Juri</h2> 
            <div>
                <input @change="(e) => {jumlahJuri = e.target.value}" type="number" :value="jumlahJuri">
            </div>
        </div>        
        <div>
            <h2>Masukkan Jumlah Tim</h2>
            <div><input type="number" @input="(e) => {validateInput(e); jumlahTim = e.target.value;}"></div>
        </div>
        <div class="teams">
            <h2>Masukkan tim</h2> 
            <div v-for="n in Number(jumlahTim)" style="border-radius: 10px; border: 1px solid black; background-color: white; padding: 0.5em; width: fit-content;">
                <input @input="(e) => {teamNames[n-1]['nama'] = e.target.value;}" type="text" placeholder="NAMA">
                <input @input="(e) => {teamNames[n-1]['noc'] = e.target.value;}" type="text" placeholder="NOC">
            </div>
        </div>
        <div class="buttons">
            <button @click="(e) => sumbit(e)">Submit</button>
        </div>
        <div>
            <h1>Available Tournament</h1>
            <div class="turnamen-nama-container">
                <div class="turnamen-nama" v-for="turnamen in turnamens" @click="(e) => goToPage(turnamen.id)">
                    {{ turnamen.nama }}
                </div> 
                <br>
                <div class="turnamen-nama" @click="goHome">HOME</div> 
            </div>
        </div>
        </div>
    </div>
</template>

<style scoped>
    .body {
        background-color: darkblue;
        min-height: 100vh;
        /* min-width: 100vw; */
        color: white;
        font-family: "Franklin Gothic Medium", "Arial Narrow", Arial, sans-serif;
    }

    .turnamen-nama-container {
        display: flex;
        flex-direction: column;
        height: 300px;
        flex-wrap: wrap;
        width: fit-content;
    }

    .turnamen-nama {
        border: 1px solid darkblue;
        color: darkblue;
        background-color: white;
        padding: 0.5em;
        width: fit-content;
        border-radius: 12px;
        cursor: pointer;
    }
</style>