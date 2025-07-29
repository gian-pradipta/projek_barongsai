<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useTimer } from '../composables/useTimer';
import { io } from 'socket.io-client';
import { useRoute } from 'vue-router';
import { useTurnamenAndTim } from '../composables/useTurnamenAndTim';

const count = ref(0)
const {time, start, stop, ms, m, s, h} = useTimer()
const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value % 60)).padStart(2, "0")}:${String(Math.floor(ms.value/10)).padStart(2, "0")}`);
const route = useRoute()
const tId = route.params.id

const socket = io("http://localhost:3000")
const { tims, getTurnamenInfo, t_nama } = useTurnamenAndTim()

watch(timer, (new_val) => {
    socket.emit("time_update", new_val)
})

onMounted(() => {
    getTurnamenInfo(tId)
    socket.on('connect', () => {
        console.log('Connected:', socket.id)
        socket.emit('chat message', 'Hello from Vue!')
    })

    socket.on('chat message', (msg) => {
        console.log('Received message:', msg)
    })
})

</script>

<template>
    <div class="body">
    <div class="header">
        <p>{{ t_nama }}</p>
        <p>BARONGSAI TRADISIONAL - KOTA JOGJA</p>
    </div>
    <div class="scoring">
        <table class="scoring">
            <tr>
                <td>&nbsp;</td>
                <td>JUDGE 1</td>
                <td>JUDGE 2</td>
                <td>JUDGE 3</td>
                <td>JUDGE 4</td>
                <td>JUDGE 5</td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td class="scoring-taolu-movement">TAOLU-MOVEMENT</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td class="scoring-deduction">DEDUCTION</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
            <tr>
                <td class="scoring-total">TOTAL SCORE</td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            </tr>
        </table>
    </div>
    <div class="scoring-options">
        <div class="taolu-and-deduction">
            <p>TAOLU MOVEMENT</p>
            <input type="text" class="taolu-input">
            <p>DEDUCTION</p>
            <div class="deduction-options">
                <div></div>
                <div></div>
                <div></div>
                <div></div>
            </div>
        </div>
        <div class="time-and-average">
            <table>
                <tr><td>TIME: {{ timer }}</td></tr>
                <tr><td>&nbsp;</td></tr>
                <tr><td colspan="2">AVERAGE</td></tr>
                <tr><td>MIDDLE</td>
                    <td rowspan="2" class="average-score">
                        9.30
                    </td>
                </tr>
                <tr><td>THREE</td></tr>
            </table>
        </div>
        <div class="misc-container">
            <div class="scoring-status-container">
                <div class="current-placing">
                    <p>CURRENT PLACING</p>
                    <p>1</p>
                </div>
                <div class="final-scoring">
                    <p>FINAL SCORE</p>
                    <p>09.30</p>
                </div>
            </div>
            <div class="action-buttons">
                <div @click="start">START</div>
                <div @click="stop">STOP</div>
                <div>SUBMIT</div>
                <div>NEXT</div>
            </div>
        </div>
    </div>
    </div>
</template>

<style scoped src="../components/css/Summary.css">
</style>
