import { Database } from "better-sqlite3";

export default class PenilaianRepository {
    private db : Database;
    constructor(db : Database) {
        this.db = db;
    }

    getAllPenilaian() {
        const penilaian = this.db.prepare("SELECT * FROM penilaian").all();
        return penilaian;
    }

    getAllPenilaianOnKejuaraan(kejuaraanId : number) {
        const penilaian = this.db.prepare("SELECT * FROM penilaian WHERE kejuaraan_id = ?").all(kejuaraanId);
        return penilaian;
    }

    addPenilaian(formPenilaian : any) {
        try {
            const stmt = this.db.prepare(`INSERT INTO nilai (
                sopan_santun,
                judul_alur,
                bentuk,
                ekspresi,
                musik,
                tradisional,
                komposisi,
                hasil_permainan,
                keterampilan,
                seragam,
                time
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?)`);

            const result = stmt.run(
                formPenilaian.sopan_santun,
                formPenilaian.judul_alur,
                formPenilaian.bentuk,
                formPenilaian.ekspresi,
                formPenilaian.musik,
                formPenilaian.tradisional,
                formPenilaian.komposisi,
                formPenilaian.hasil_permainan,
                formPenilaian.keterampilan,
                formPenilaian.seragam,
                formPenilaian.time
            );

            if (result.changes <= 0) return false;
            const nilai_id = result.lastInsertRowid;
            const stmt2 = this.db.prepare(`INSERT INTO penilaian (
                kejuaraan_id, nilai_id, juri_id, nama_tim
            ) VALUES(?,?,?,?)`);

            console.log("Hello")
            const result2 = stmt2.run(
                formPenilaian.kejuaraan_id,
                nilai_id,
                formPenilaian.juri_id,
                formPenilaian.nama_tim
            );

            return result2.changes > 0;
        } catch (error : any) {
            console.error("Insert Failed", error.message);
            return false;
        }
    }

    getPenilaian(turnamenId : number ,juriId : number) {
        try {
            const stmt = this.db.prepare("SELECT * FROM penilaian WHERE kejuaraan_id = ? AND juri_id = ?")
            const data = stmt.get(turnamenId, juriId)
            if (!data) {
                return {
                    status: false,
                    error: "No Penilaian Found"
                }
            }
            return {
                status: true,
                data: data
            }
        } catch (error : any) {
            return {
                status: false,
                error: error.message
            }
        }
    }
}

