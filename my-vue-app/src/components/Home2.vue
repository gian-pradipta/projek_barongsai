<script setup>
import { onMounted } from 'vue';

const apiUrl = import.meta.env.VITE_URL;

onMounted(() => {
    console.log(apiUrl)
})
</script>

<template>
<div class="body">
    <h1>Hello World</h1>

</div>
</template>

<style scoped>

</style>