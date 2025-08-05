import { computed, ref } from "vue";

export default function useJuri() {
    const URL = import.meta.env.VITE_URL;

    const addPenilaian = async (form) => {
        try {
            const res = await fetch(`${URL}api/penilaian`, {
            method: "POST",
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

    const getJuri = async (id) => {
        try {
            const data = await (await fetch(`${URL}api/judges/${id}`)).json()
            return data.data;
        } catch (error) {
            console.log(error)
        }
    }

    return {
        addPenilaian, getJuri
    }
}