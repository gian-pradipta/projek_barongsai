<script setup>
import { onMounted, reactive, ref, toRaw } from 'vue';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';
import { io } from "socket.io-client"
import useSummary from '../composables/useSummary';
import Summary from './Summary.vue';

const {getCurrStatus, curr_turnamen_tipe} = useTurnamenAndTim();
const URL = import.meta.env.VITE_URL;
const socket = io(URL)
const summary = ref(null);

onMounted(async () => {
    socket.on('connect', async ()=> {
        (await getCurrStatus());
        summary.value = useSummary(curr_turnamen_tipe);
    })

    socket.on('refresh:curr_turnamen_status', async () => {
        console.log("Hello");
        (await getCurrStatus());
        summary.value = useSummary(curr_turnamen_tipe);
    })
});

</script>

<template>
    <div>
    </div>
    <Summary v-if="summary" :summary="toRaw(summary)"></Summary>
</template>