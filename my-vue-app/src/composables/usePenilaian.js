import { computed, ref, warn } from "vue";

export default function usePenilaian() {
    const URL = import.meta.env.VITE_URL;
    const penilaian = ref([])
    const penilaianGroupedByTim = ref([])
    const penilaianTimByJuri = ref({})
    const updatePenilaian = async (form) => {
        try {
            const res = await fetch(`${URL}api/penilaian`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
                body: JSON.stringify(form)
            });

            if (!res.ok) {
                const err = await res.text();
                throw new Error(`Server error: ${res.status} - ${err}`);
            }

            const data = await res.json();
            console.log("✅ Response:", data);
        } catch (err) {
            console.error("❌ Fetch failed:", err);
        }
    }

    const getPenilaianGroupedByJuri = async (id) => {
        try {
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${id}/juri`)).json()
            penilaian.value = data.data;
        } catch (error) {
            console.log(error)
        }
    }

    const getPenilaianGroupedByTim = async (id) => {
        try {
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${id}/tim`)).json()
            penilaianGroupedByTim.value = data.data;
        } catch (error) {
            console.log(error)
        }
    }

    const getPenilaianTimByJuri = async (turnamenId, juriId, timId) => {
        try {
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${turnamenId}/tim/${timId}/juri/${juriId}`)).json();
            penilaianTimByJuri.value = data.data[0]
            console.log(penilaianTimByJuri.value)
        } catch (error) {
            console.log(error) 
        }
    }

    const updateDeduksi = async (turnamenId, timId, warna) => {
        try {
            const form = {hijau: warna == "hijau" ? 1 : 0 ,kuning:  warna == "kuning" ? 1 : 0,hitam: warna == "hitam" ? 1 : 0,merah: warna == "merah" ? 1 : 0}
            console.log(JSON.stringify(form))
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${turnamenId}/tim/${timId}`, {
                method: "PUT",
                headers : {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify((form))
            })).json();
            console.log(data)
        } catch (error) {
            console.log(error) 
        }
    }

    const removeDeduksi = async (turnamenId, timId, warna) => {
        try {
            const form = {hijau: warna == "hijau" ? -1 : 0 ,kuning:  warna == "kuning" ? -1 : 0,hitam: warna == "hitam" ? -1 : 0,merah: warna == "merah" ? -1 : 0}
            console.log(JSON.stringify(form))
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${turnamenId}/tim/${timId}`, {
                method: "PUT",
                headers : {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify((form))
            })).json();
            console.log(data)
        } catch (error) {
            console.log(error) 
        }
    }

    const updateKeterampilan = async (turnamenId, timId, keterampilan) => {
        console.log(keterampilan)
        try {
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${turnamenId}/tim/${timId}/keterampilan`, {
                method: "PUT",
                headers : {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({keterampilan: keterampilan})
            })).json();
            console.log(data)
        } catch (error) {
            console.log(error) 
        }
    }
    return {
        updatePenilaian, getPenilaianGroupedByJuri, penilaian, penilaianGroupedByTim, getPenilaianGroupedByTim, getPenilaianTimByJuri, penilaianTimByJuri, updateDeduksi, updateKeterampilan, removeDeduksi
    }
}