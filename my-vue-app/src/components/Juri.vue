<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';
import usePenilaian from '../composables/usePenilaian';

const router = useRouter();
const { id } = defineProps({
  id : String
})
const { getPenilaianGroupedByJuri, penilaian } = usePenilaian()

const goToJuriBawah = (juriId) => {
  router.push({
    name: "juriBawah",
    params: {
      id: id,
      juriId : juriId
    }
  })
}

const goToJuriAtas = () => {
  router.push({
    name: "juriAtas",
    params: {
      id: id,
    }
  })
}

const judges = ref([])

const URL = import.meta.env.VITE_URL;
onMounted(async () => {
  const data = await (await fetch(`${URL}api/judges`)).json();
  if (data.ok) {
    judges.value = data.judges;
  }
  (await getPenilaianGroupedByJuri(id))
  const jumlahJuri = Object.keys(penilaian.value.juri).length
  judges.value.splice(jumlahJuri - judges.value.length)
})

</script>

<template>
  <button @click="goToJuriAtas()">Taolu</button>
  <div v-if="judges.length > 0">
    <button v-for="judge of judges" @click="e => {goToJuriBawah(judge.id)}">{{ judge.nama }}</button>
  </div>
</template>

<style scoped>
</style>
