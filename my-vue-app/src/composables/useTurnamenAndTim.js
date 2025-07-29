import { computed, ref } from "vue";

export function useTurnamenAndTim() {
    const URL = "http://localhost:3000/";
    const turnamens = ref([])
    const t_nama = ref("")
    const tims = ref([])
    const addTurnamenAndTim = async (body) => {
        try {
            const resp = await fetch(
                `${URL}api/turnamen-and-tim`,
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

    return {
        addTurnamenAndTim, turnamens, getTurnamenInfo, tims, t_nama, getTurnamen
    }
}