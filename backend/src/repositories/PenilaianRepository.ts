import { Database } from "better-sqlite3";

export default class PenilaianRepository {
    private db : Database;
    constructor(db : Database) {
        this.db = db;
    }

    getAllPenilaian(turnamenId : number) {
        try {
            const stmt = this.db.prepare("SELECT * FROM penilaian WHERE kejuaraan_id = ?")
            const data = stmt.all(turnamenId)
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

    addPenilaian(formPenilaian : any) {
        try {
            const stmt = this.db.prepare(`INSERT INTO penilaian (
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
                time,
                kejuaraan_id,
                tim_id,
                juri_id
            ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);

            console.log(stmt.source)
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
                formPenilaian.time,
                formPenilaian.kejuaraan_id,
                formPenilaian.nama_tim,
                formPenilaian.juri_id,
            );

            if (result.changes <= 0) {
                return {
                    status: false,
                    error: "Failed to Insert Data"
                }
            }
            return {
                status: true,
            }
        
        } catch (error : any) {
            return {
                status: false,
                error: error.message
            }
        }
    }

    updatePenilaian(formPenilaian : any) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian 
                SET sopan_santun = ?,
                judul_alur = ?,
                bentuk = ?,
                ekspresi = ?,
                musik = ?,
                tradisional = ?,
                komposisi = ?,
                hasil_permainan = ?,
                keterampilan = ?,
                seragam = ?,
                time = ?
                WHERE 
                kejuaraan_id = ? AND
                tim_id = ? AND
                juri_id = ?
            `);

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
                formPenilaian.time,
                formPenilaian.kejuaraan_id,
                formPenilaian.nama_tim,
                formPenilaian.juri_id,
            );

            if (result.changes <= 0) {
                return {
                    status: false,
                    error: "Failed to Insert Data"
                }
            }
            return {
                status: true,
            }
        
        } catch (error : any) {
            return {
                status: false,
                error: error.message
            }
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

    getPenilaianOnTim(turnamenId : number, juriId : number, tim_id : number) {
        try {
            const stmt = this.db.prepare("SELECT * FROM penilaian WHERE kejuaraan_id = ? AND juri_id = ?AND tim_id = ?")
            const data = stmt.get(turnamenId, juriId, tim_id)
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