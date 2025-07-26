<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router';

const router = useRouter();
const { id } = defineProps({
  id : String
})

const goToPage = (namaJuri, juriId) => {
  router.push({
    name: "juriBawah",
    params: {
      id: id,
      juriId : juriId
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
  <div v-if="judges.length > 0">
    <button v-for="judge of judges" @click="e => {goToPage(judge.nama, judge.id)}">{{ judge.nama }}</button>
  </div>
</template>

<style scoped>
</style>
