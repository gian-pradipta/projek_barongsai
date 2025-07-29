import { Database } from "better-sqlite3";

export default class PenilaianRepository {
    private db : Database;
    constructor(db : Database) {
        this.db = db;
    }

    updateDeduksi(deduksi : number ,turnamenId : number, timId : number) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian
                SET deduksi = ?
                WHERE kejuaraan_id = ? AND tim_id = ? 
            `)
            const result = stmt.run(deduksi, turnamenId, timId)
            if (result.changes <= 0) {
                return {
                    status: false,
                    error: "Gagal update deduksi"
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
                    time = ?,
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

    getPenilaian(turnamenId : number, juriId? : number, timId? : number) {
        try {
            let query ="SELECT * FROM penilaian WHERE kejuaraan_id = ?"
            const params : number[] = [turnamenId]
            if (juriId !== undefined) {
                query += " AND juri_id = ?";
                params.push(juriId);
            }

            if (timId !== undefined) {
                query += " AND tim_id = ?";
                params.push(timId);
            }
            const stmt = this.db.prepare(query)
            const data = stmt.all(...params)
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