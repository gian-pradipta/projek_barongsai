import { Database } from "better-sqlite3";
import { error, log } from "console";
import { body } from "express-validator";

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

    getTim(kejuaraan_id : number) {
        try {
            const stmt = this.db.prepare(`
                SELECT kejuaraan.id as k_id, kejuaraan.nama as k_nama, tim.id as t_id, tim.nama as t_nama FROM kejuaraan INNER JOIN tim
                ON kejuaraan.id = tim.kejuaraan_id
                WHERE kejuaraan.id = ?     
            `)
            type ResultObject = {
                k_id: number;
                k_nama: string;
                t_id: number;
                t_nama: string;
            };
            const data = stmt.all(kejuaraan_id) as ResultObject[]
            return {
                status: true,
                body: data,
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


}