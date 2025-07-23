<script setup>
import { computed, ref } from 'vue'
import { useTimer } from '../composables/useTimer';

const count = ref(0)
const {time, start, stop, ms, m, s, h} = useTimer()
const timer = computed(() => `${String(Math.floor(m.value)).padStart(2, "0")}:${String(Math.floor(s.value)).padStart(2, "0")}:${String(Math.floor(ms.value/10)).padStart(2, "0")}`);

</script>

<template>
    <div class="body">
    <div class="header">
        <p>KEJURDA FOBI DIY 2025</p>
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
