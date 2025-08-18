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
            console.log(data);
            penilaianGroupedByTim.value = data.data;
        } catch (error) {
            console.log(error)
        }
    }

    const getPenilaianTimByJuri = async (turnamenId, juriId, timId) => {
        try {
            const data = await (await fetch(`${URL}api/penilaian/turnamen/${turnamenId}/tim/${timId}/juri/${juriId}`)).json();
            penilaianTimByJuri.value = data.data[0]
        } catch (error) {
            console.log(error) 
        }
    }

    const patchPenilaian = async (identifier, patchObject) => {
        try {
            let url = `${URL}api/penilaian/`;
            if (typeof identifier.turnamenId !== 'undefined') {
                url += `turnamen/${identifier.turnamenId}/`;
            }
            if (typeof identifier.timId !== 'undefined') {
                url += `tim/${identifier.timId}/`;
            }
            if (typeof identifier.juriId !== 'undefined') {
                url += `juri/${identifier.juriId}/`;
            }

            const data = await (await fetch(url, {
                method: "PATCH",
                headers : {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(patchObject)
            })).json();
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
        } catch (error) {
            console.log(error) 
        }
    }

    const getTheFirstPenilaian = (timId) => {
        if (timId)
            return penilaianGroupedByTim.value.tim?.[timId.value]?.penilaian[0];
        return undefined;
    }
    
    const getTeamSummary = (timId) => {
        if (timId) {
            return penilaianGroupedByTim.value.tim?.[timId];
        }
        return undefined;
    }

    const getOnePenilaian = (timId, juriId) => {
        if (timId && juriId) {
            const scores = penilaianGroupedByTim.value.tim?.[timId]?.penilaian;
            if (!scores) return undefined;
            return scores.find((score) => score.juri_id == juriId);
        }
        return undefined;
    }

    const getPenilaianOnTim = (timId) => {
        if (timId)
            return penilaianGroupedByTim.value.tim?.[timId]?.penilaian;
        return undefined;
    }

    return {
        updatePenilaian, getPenilaianGroupedByJuri, penilaian, penilaianGroupedByTim, getPenilaianGroupedByTim, getPenilaianTimByJuri, penilaianTimByJuri, patchPenilaian, updateKeterampilan, getTheFirstPenilaian, getTeamSummary, getOnePenilaian, getPenilaianOnTim
    }
}