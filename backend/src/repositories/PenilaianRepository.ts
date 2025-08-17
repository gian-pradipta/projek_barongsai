import { Database } from "better-sqlite3";
import { Deduksi, FormPatchPenilaian, FormPenilaian } from "../types/PenilaianTypes";

export default class PenilaianRepository {
    private db : Database;
    constructor(db : Database) {
        this.db = db;
    }

    updateDeduksi(deduksi : Deduksi ,turnamenId : number, timId : number) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian
                SET merah = merah + ?,
                    kuning = kuning + ?,
                    hijau = hijau + ?,
                    hitam  = hitam + ?
                WHERE kejuaraan_id = ? AND tim_id = ? 
            `)
            const result = stmt.run(deduksi.merah,deduksi.kuning,deduksi.hijau, deduksi.hitam, turnamenId, timId)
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

    updateKeterampilan(deduksi : number ,turnamenId : number, timId : number) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian
                SET keterampilan = ?
                WHERE kejuaraan_id = ? AND tim_id = ? 
            `)
            const result = stmt.run(deduksi, turnamenId, timId)
            if (result.changes <= 0) {
                return {
                    status: false,
                    error: "Gagal update keterampilan"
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
                    error: "Failed to Update Data"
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

    patchPenilaian(formPenilaian : FormPatchPenilaian) {
        try {
            let query = "UPDATE penilaian SET";
            let delim = " ";
            const values = [];
            const identifiers = [];
            for (const key of Object.keys(formPenilaian) as (keyof FormPenilaian)[]) {
                if (["juri_id", "tim_id", "kejuaraan_id"].includes(key)) {
                    continue;
                }
                query += `${delim}${key} = ?`
                values.push(formPenilaian[key])
                delim = ", "
            }
            query += ` WHERE true`;
            if (formPenilaian.juri_id) {
                identifiers.push(formPenilaian.juri_id)
                query += ` AND juri_id = ?`;
            }
            if (formPenilaian.tim_id) {
                identifiers.push(formPenilaian.tim_id)
                query += ` AND tim_id = ?`;
            }
            if (formPenilaian.kejuaraan_id) {
                identifiers.push(formPenilaian.kejuaraan_id)
                query += ` AND kejuaraan_id = ?`;
            }
            const stmt = this.db.prepare(query);
            const res = stmt.run(...values, ...identifiers);
            if (res.changes <= 0) {
                return {
                    status : false,
                    error: "Failed to Update Data"
                }
            }
            return {
                status : true,
                data: {
                    changed_id: res.lastInsertRowid
                }
            }

        } catch (error : any) {
            return {
                status : false,
                error: error.message
            }
        }
    }

    getPenilaian(turnamenId : number, juriId? : number, timId? : number) {
        try {
            let query =`SELECT penilaian.*, tim.nama as tim_nama, tim.noc as noc,juri.nama as juri_nama
            FROM penilaian INNER JOIN tim ON penilaian.tim_id = tim.id
            INNER JOIN juri ON penilaian.juri_id = juri.id 
            WHERE penilaian.kejuaraan_id = ?`
            const params : number[] = [turnamenId]
            if (juriId !== undefined) {
                query += " AND penilaian.juri_id = ?";
                params.push(juriId);
            }
            if (timId !== undefined) {
                query += " AND penilaian.tim_id = ?";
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