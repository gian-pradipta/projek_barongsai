<script setup>
import { computed, onMounted, ref, watch } from 'vue';
import NumberUtils from '../utils/NumberUtils/NumberUtils';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { useRouter } from 'vue-router';

const namaTurnamen = ref("")
const jumlahTim = ref(5);
const clip = NumberUtils.clip
const { addTurnamenAndTim, getTurnamen, turnamens } = useTurnamenAndTim()

const teamNames = ref([])
const availTurnamen = ref([])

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
const goToPage = (turnamenId) => {
    router.push({
        name: "juriSelections",
        params: {
            id: turnamenId
        }
    })
}

const sumbit = (e) => {
    const names = teamNames.value.filter(name => {
        return name
    })
    const data = {
        nama_turnamen: namaTurnamen.value,
        tim: names
    }
    addTurnamenAndTim(data);
    
}


</script>

<template>
    <div>
        <h1>Masukkan Nama Turnamen</h1>
        <input @change="(e) => {namaTurnamen = e.target.value;}" type="text" :value="namaTurnamen">
        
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