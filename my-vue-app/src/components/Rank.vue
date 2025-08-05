<script setup>
import { onMounted } from 'vue';
import usePenilaian from '../composables/usePenilaian';
    const { getPenilaianGroupedByTim, penilaianGroupedByTim } = usePenilaian();
    onMounted( async () => {
        socket.on('connect', () => {
            console.log('Connected:', socket.id);
            getPenilaianGroupedByTim()
        });
        socket.on('update:penilaian', (msg) => {
            getPenilaianGroupedByTim(tId.value);
            getPenilaianGroupedByJuri(tId.value);
        });
    })
</script>

<template>
    <h1>Hello</h1>
</template>