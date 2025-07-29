import { Database } from "better-sqlite3";
import { error, log } from "console";
import { body } from "express-validator";
import { console } from "inspector";

export default class TurnamenAndTimRepository {
    private db : Database;

    constructor(db : Database) {
        this.db = db;
    }

    getTurnamen() {
        try {
            const stmt = this.db.prepare("SELECT * FROM kejuaraan")  
            type ResultObject = {
                id: number,
                nama: string,
            };
            const data = stmt.all() as ResultObject[]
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

    getTurnamenInfo(kejuaraan_id : number) {
        try {
            const stmt = this.db.prepare(`
                SELECT kejuaraan.id as k_id, kejuaraan.nama as k_nama, tim.id as t_id, tim.nama as t_nama FROM kejuaraan INNER JOIN tim
                ON kejuaraan.id = tim.kejuaraan_id
                WHERE kejuaraan.id = ?     
            `)
            type TimObject = {
                k_id: number;
                k_nama: string;
                t_id: number;
                t_nama: string;
            };
            type KejuaraanObject = {
                id : number,
                nama : string,
            }
            const data = stmt.all(kejuaraan_id) as TimObject[]
            const stmt2 = this.db.prepare(`
                SELECT * FROM kejuaraan WHERE id = ?
            `)
            const data2 = stmt2.get(kejuaraan_id) as KejuaraanObject
            const return_data = {
                k_id : data2.id,
                k_nama : data2.nama,
                tim : data 
            }
            return {
                status: true,
                body: return_data,
            }
        } catch (err : any) {
            return {
                status: false,
                error: err.message
            }
        }
    }

    addTournamentAndTim(nama : string, namaTim : string[]) {
        let id;
        try {
            const stmt = this.db.prepare(`
                INSERT INTO kejuaraan (nama) VALUES (?)
            `);

            const stmt2 = this.db.prepare(`
                INSERT INTO tim (nama, kejuaraan_id) VALUES (?, ?)
            `);

            const transaction = this.db.transaction((teams) => {
                const res = stmt.run(nama)
                id = res.lastInsertRowid;
                for (const team of teams) {
                    stmt2.run(team, res.lastInsertRowid);
                }
            })
            transaction(namaTim)
            return {
                status: true,
                insertedTournamentId: id
            } 
        } catch (err : any) {
            return {status: false, error: err.message};
        }
    }

    prepareATurnamen(nama : string, jumlahJuri: number, tims: string[]) {
        try {
            const stmtTurnamen = this.db.prepare(`
                INSERT INTO kejuaraan (nama) VALUES (?)
            `);
            const stmtTim = this.db.prepare(`
                INSERT INTO tim (nama, kejuaraan_id) VALUES (?, ?)
            `);
            const stmtPenilaian = this.db.prepare("INSERT INTO penilaian (kejuaraan_id, juri_id, tim_id) VALUES (?,?,?)")
            let turnamenId;
            let timId;
            const transaction = this.db.transaction((teams) => {
                const res = stmtTurnamen.run(nama)
                turnamenId = res.lastInsertRowid;
                for (const team of teams) {
                    const resTim = stmtTim.run(team, res.lastInsertRowid);
                    timId = resTim.lastInsertRowid;
                    for (let i = 0; i < jumlahJuri ; i++) {
                        const juriId = i + 1;
                        stmtPenilaian.run(turnamenId, juriId, timId)
                    }
                }
            })
            transaction(tims)
            return {
                status: true,
                insertedTournamentId: turnamenId
            } 
        } catch (err : any) {
            return {status: false, error: err.message};
        }
    }

}