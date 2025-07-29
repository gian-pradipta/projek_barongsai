<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';

const router = useRouter();
const { id } = defineProps({
  id : String
})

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

onMounted(async () => {
  const data = await (await fetch(`http://localhost:3000/api/judges`)).json();
  if (data.ok) {
    judges.value = data.judges;
  }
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
