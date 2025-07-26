async function main() {
  const form = {
    sopan_santun: 1,
    judul_alur: 1,
    bentuk: 1,
    ekspresi: 1,
    musik: 1,
    tradisional: 1,
    komposisi: 1,
    hasil_permainan: 1,
    keterampilan: 1,
    seragam: 1,
    time: 20,
    kejuaraan_id: 10,
    juri_id: 5,
    nama_tim: 15
  };

  try {
    const res = await fetch("http://localhost:3000/api/penilaian", {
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

main();
