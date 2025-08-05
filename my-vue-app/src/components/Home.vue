<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import NumberUtils from '../utils/NumberUtils/NumberUtils';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { useRouter } from 'vue-router';

const { prepareATurnamen, getTurnamen, turnamens, getTurnamenInfo, tims, setCurrStatus } = useTurnamenAndTim()
const namaTurnamen = ref("")
const jumlahTim = ref(5);
const teamNames = ref([])
const jumlahJuri = ref(5)

watch(jumlahTim, (newJumlah) => {
  const newLength = Number(newJumlah)
  teamNames.value.length = newLength
  for (let i = 0; i < newLength; i++) {
    if (teamNames.value[i] === undefined) teamNames.value[i] = ''
  }
})

onMounted(() => {
    getTurnamen()
})

const router  = useRouter()
const goToPage = async (turnamenId) => {
    (await getTurnamenInfo(turnamenId));
    const teams = tims.value.map(tim => tim.t_id);
    (await setCurrStatus(turnamenId, 0, teams));
    router.push({
        name: "juriSelections",
        params: {
            id: turnamenId
        }
    })
}

const sumbit = async (e) => {
    const names = teamNames.value.filter(name => {
        return name
    })
    const data = {
        nama: namaTurnamen.value,
        jumlah_juri: Number(jumlahJuri.value),
    };
    (await prepareATurnamen(data));
    getTurnamen();
}


</script>

<template>
    <div>
        <h1>Masukkan Nama Turnamen</h1>
        <input @change="(e) => {namaTurnamen = e.target.value;}" type="text" :value="namaTurnamen">
        <div class="jumlah-juri">
            <h2>Masukkan Jumlah Juri</h2> 
            <div>
                <input @change="(e) => {jumlahJuri = e.target.value}" type="number" :value="jumlahJuri">
            </div>
        </div>        
        <div class="teams">
            <h2>Masukkan Nama tim</h2> 
            <div v-for="n in Number(jumlahTim)">
                <input @change="(e) => {teamNames[n] = e.target.value;}" type="text">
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
            </div>
        </div>
    </div>
</template>

<style scoped>

    .turnamen-nama-container {
        display: flex;
    }

    .turnamen-nama {
        border: 1px solid black;
        padding: 0.5em;
        width: fit-content;
        border-radius: 12px;
    }
</style>