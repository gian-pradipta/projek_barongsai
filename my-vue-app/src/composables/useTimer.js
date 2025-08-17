import { computed, ref } from "vue";

export function useTimer() {
    const startTime = ref(0)
    const time = ref(0);
    let interval = null;
    const ms = computed(() => time.value % 1000)
    const s = computed(() => time.value / 1000)
    const m = computed(() => s.value / 60)
    const h = computed(() => m.value / 60)

    const update = () => {
        const now = Date.now();
        time.value = Math.floor(now - startTime.value);
    }

    const start = (customStart = null) => {
        startTime.value = isNaN(Number(customStart)) ?  Date.now() : customStart;
        console.log(startTime.value);
        if (interval !== null) return;
        interval = setInterval(() => {
            update()
        }, 10);
    };

    const stop = () => {
        clearInterval(interval)
        interval = null;
    };

    return { time, ms, s, m, h, start, stop};
}