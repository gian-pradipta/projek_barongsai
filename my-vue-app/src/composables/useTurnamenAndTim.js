import { computed, ref } from "vue";

export function useTurnamenAndTim() {
    const URL = import.meta.env.VITE_URL;
    const turnamens = ref([])
    const t_nama = ref("")
    const tims = ref([])
    const curr_tim_id = ref(0)
    const curr_turnamen_id = ref(0)
    const curr_tims = ref([])

    const prepareATurnamen = async (body) => {
        try {
            console.log(body)
            const resp = await fetch(
                `${URL}api/turnamen-and-tim/turnamen`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(body),
                },
            )
            const data = await resp.json();
            console.log(data)
        } catch (error) {
            console.log(error.message)
        }
    }

    const getTurnamen = async () => {
        try {
            const resp = await fetch(
                `${URL}api/turnamen-and-tim/turnamen`,
            )
            const data = await resp.json();
            turnamens.value = data.data;
            console.log(data)
        } catch (error) {
            console.log(error.message)
        }
    }

    const getTurnamenInfo = async (tId) => {
        try {
            const resp = await fetch(
                `${URL}api/turnamen-and-tim/turnamen/${tId}`,
            )
            const data = await resp.json();
            tims.value = data.data.tim;
            t_nama.value = data.data.k_nama;
            console.log(data)
        } catch (error) {
            console.log(error.message) 
        }
    }

    const setCurrStatus = async (turnamen_id, tim_id, tims) => {
        try {
            const resp = await fetch(
                `${URL}api/turnamen-and-tim/turnamen/status`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        curr_tim_id : tim_id,
                        curr_turnamen_id : turnamen_id,
                        tims: tims
                    })
                }
            )
            const data = await resp.json();
            console.log(data)
            curr_tim_id.value = data.data.curr_tim_id
            curr_turnamen_id.value = data.data.curr_turnamen_id
            curr_tims.value = data.data.tims
            console.log(data)
        } catch (error) {
            console.log(error)
        }
    }

    const getCurrStatus = async () => {
        try {
            const resp = await fetch(
                `${URL}api/turnamen-and-tim/turnamen/status`,
            )
            const data = await resp.json();
            curr_tim_id.value = data.data.curr_tim_id
            curr_turnamen_id.value = data.data.curr_turnamen_id
            curr_tims.value = data.data.tims
            console.log(data)
        } catch (error) {
            console.log(error.message) 
        }
    }

    return {
        prepareATurnamen, turnamens, getTurnamenInfo, tims, t_nama, getTurnamen, setCurrStatus,
        getCurrStatus, curr_tim_id, curr_turnamen_id, curr_tims
    }
}