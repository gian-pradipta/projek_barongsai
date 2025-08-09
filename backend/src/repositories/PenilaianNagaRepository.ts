import { Database } from "better-sqlite3";
import { Deduksi, formPenilaianNaga } from "../types/PenilaianTypes";

export default class PenilaianNagaRepository {
    private db : Database;
    constructor(db : Database) {
        this.db = db;
    }

    updateDeduksi(deduksi : Deduksi ,turnamenId : number, timId : number) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian_naga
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
            const stmt = this.db.prepare(`UPDATE penilaian_naga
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

    updatePenilaian(formPenilaian : formPenilaianNaga
    ) {
        try {
            const stmt = this.db.prepare(`UPDATE penilaian_naga
                SET pache = ?,
                    youlong = ?,
                    chuanten = ?,
                    fanguen = ?,
                    zutuzaoxing = ?,
                    semangat = ?,
                    peralatan = ?,
                    keserasian = ?,
                    tingkat_kesulitan = ?,
                    time = ?
                WHERE 
                    kejuaraan_id = ? AND
                    tim_id = ? AND
                    juri_id = ?
            `);
            const result = stmt.run(
                formPenilaian.pache,
                formPenilaian.youlong,
                formPenilaian.chuanten,
                formPenilaian.fanguen,
                formPenilaian.zutuzaoxing,
                formPenilaian.semangat,
                formPenilaian.peralatan,
                formPenilaian.keserasian,
                formPenilaian.tingkat_kesulitan,
                formPenilaian.time,
                formPenilaian.kejuaraan_id,
                formPenilaian.tim_id,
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

    getPenilaian(turnamenId : number, juriId? : number, timId? : number) {
        try {
            let query =`SELECT penilaian_naga.*, tim.nama as tim_nama, tim.noc as noc,juri.nama as juri_nama
            FROM penilaian_naga INNER JOIN tim ON penilaian_naga.tim_id = tim.id
            INNER JOIN juri ON penilaian_naga.juri_id = juri.id 
            WHERE penilaian_naga.kejuaraan_id = ?`
            const params : number[] = [turnamenId]
            if (juriId !== undefined) {
                query += " AND penilaian_naga.juri_id = ?";
                params.push(juriId);
            }
            if (timId !== undefined) {
                query += " AND penilaian_naga.tim_id = ?";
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