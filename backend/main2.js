
async function get() {
  try {
    const res = await fetch("http://localhost:3000/api/penilaian/turnamen/13")
    const data = await res.json()
    console.log(data)
  } catch (error) {
    console.log(error)     
  }
}

async function main() {
  const form = {
    sopan_santun: 10,
    judul_alur: 9,
    bentuk: 8,
    ekspresi: 2,
    musik: 1,
    tradisional: 1,
    komposisi: 1,
    hasil_permainan: 1,
    keterampilan: 1,
    seragam: 1,
    time: 20,
    deduksi: 2,
    kejuaraan_id: 13,
    juri_id: 1,
    nama_tim: 19
  };

  const turnamenPreparation = {
    nama : "Turnamen Barongsai 2025",
    jumlah_juri : 5,
    tims: [
      "Tim A",
      "Tim A",
      "Tim A"
    ],
  }

  const setting = {
    curr_tim_id : 15,
    curr_turnamen_id : 10
  }

  try {
    const res = await fetch("http://localhost:3000/api/penilaian/turnamen/21/tim/13", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "juri_atas_deduksi": 0.9
      })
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

main();