import { Database } from "better-sqlite3";
import { PatchTurnamenForm } from "../types/TurnamenAndTimTypes/TurnamenAndTimTypes";
import { Result } from "../types/ResultObjectType";
import { TurnamenAndTimRepoError } from "../errors/TurnamenAndTimErrors/TurnamenAndTimRepoError";
import { param } from "express-validator";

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

    deleteTurnamen(turnamenId : number) {
        try {
            const stmt = this.db.prepare(`
                DELETE FROM kejuaraan WHERE id = ?     
            `) 
            const res = stmt.run(turnamenId);
            if (res.changes <= 0) {
                return {
                    status: false,
                    error: "Failed to Delete Turnamen",
                }
            }
            return {
                status: true,
                data: "Success",
            }
        } catch (error : any) {
            return {
                status: false,
                error: error.message,
            } 
        }
    }

    // patchTurnamen(turnamenId : number, patchForm : PatchTurnamenForm) : Result<string, TurnamenAndTimRepoError> {
    //     try {
    //         // retrieve all penilaian 
    //         const retrievedScores = this.db.prepare(`
    //             SELECT * FROM penilaian WHERE kejuaraan_id = ?    
    //         `).all(turnamenId);

    //         if (!retrievedScores) {
    //             return {ok: false, error: new TurnamenAndTimRepoError("NOT FOUND ERROR", "No turnament found")};
    //         }
    //         // delete all penilaian

    //         // modify retrieved penilaian

    //         // 
    //     } catch (error : any) {
    //         return {
    //             ok: false,
    //             error: new TurnamenAndTimRepoError("UPDATE ERROR", error.message)
    //         }
    //     }
    // }

    getCurrStatus() {
        try {
            const stmt = this.db.prepare(`SELECT 
                curr_tim_id, curr_turnamen_id, kejuaraan.tipe as curr_turnamen_tipe, start_time,
                title, sub_title
                FROM curr_status INNER JOIN kejuaraan 
                ON kejuaraan.id = curr_turnamen_id 
                LIMIT 1`)
            type ResultObject = {
                curr_tim_id: number,
                curr_turnamen_id: number,
                curr_turnamen_tipe: string,
                start_time : number,
                title : string,
                sub_title : string,
                tims : number[] 
            };
            type Tim = 
                {
                    id : number
                }
            const data = stmt.get() as ResultObject
            const stmt2 = this.db.prepare("SELECT id FROM tim WHERE kejuaraan_id = ?")
            const tims = stmt2.all(data.curr_turnamen_id) as Tim[]
            data.tims = tims.map(tim => tim.id) 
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

    setCurrStatus(curr_turnamen_id: number, curr_tim_id: number, startTime : number, title : string | null, sub_title : string | null) {
        try {
            type Count = { sum: number };
            const jumlah = this.db.prepare("SELECT COUNT(*) AS sum FROM curr_status").get() as Count;
            if (jumlah.sum <= 0) {
                const stmt = this.db.prepare(`
                    INSERT INTO curr_status (curr_turnamen_id, curr_tim_id, start_time) 
                    VALUES (?, ?)
                `);
                const res = stmt.run(curr_turnamen_id, curr_tim_id, startTime);

                if (res.changes <= 0) {
                    return {
                        status: false,
                        error: "Failed to insert data"
                    };
                }
                return {
                    status: true,
                    lastId: res.lastInsertRowid
                };
            } else {
                const params : any = [curr_turnamen_id, curr_tim_id, startTime];
                let query = "UPDATE curr_status SET curr_turnamen_id = ?, curr_tim_id = ?, start_time = ?"
                if (title) {
                    query += ", title = ?";
                    params.push(title);
                }
                if (sub_title) {
                    query += ", sub_title = ?"
                    params.push(sub_title);
                }
                const stmt = this.db.prepare(query);
                const res = stmt.run(...params);
                if (res.changes <= 0) {
                    return {
                        status: false,
                        error: "Failed to update data"
                    };
                }
                return {
                    status: true,
                    message: "Updated successfully"
                };
            }

        } catch (error: any) {
            return {
                status: false,
                error: error.message
            };
        }
    }

    getTurnamenInfo(kejuaraan_id : number) {
        try {
            const stmt = this.db.prepare(`
                SELECT kejuaraan.id as k_id, kejuaraan.nama as k_nama, kejuaraan.tipe as k_tipe, tim.id as t_id, tim.nama as t_nama FROM kejuaraan INNER JOIN tim
                ON kejuaraan.id = tim.kejuaraan_id
                WHERE kejuaraan.id = ?     
            `)
            type TimObject = {
                k_id: number;
                k_nama: string;
                k_tipe: string;
                t_id: number;
                t_nama: string;
            };
            type KejuaraanObject = {
                id : number,
                nama : string,
                tipe: string;
            }
            const data = stmt.all(kejuaraan_id) as TimObject[]
            const stmt2 = this.db.prepare(`
                SELECT * FROM kejuaraan WHERE id = ?
            `)
            const data2 = stmt2.get(kejuaraan_id) as KejuaraanObject
            const return_data = {
                k_id : data2.id,
                k_nama : data2.nama,
                k_tipe: data2.tipe,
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

    prepareATurnamen(nama : string,jumlahJuri: number, tims: {nama: string, noc: string}[], tipe: string = "normal") {
        try {
            const stmtTurnamen = this.db.prepare(`
                INSERT INTO kejuaraan (nama, tipe) VALUES (?, ?)
            `);
            const stmtTim = this.db.prepare(`
                INSERT INTO tim (nama, kejuaraan_id, noc) VALUES (?, ?, ?)
            `);
            let queryPenilaian = "";
            if (tipe == "normal") queryPenilaian = "INSERT INTO penilaian (kejuaraan_id, juri_id, tim_id) VALUES (?,?,?)";
            else queryPenilaian = "INSERT INTO penilaian_naga (kejuaraan_id, juri_id, tim_id) VALUES (?,?,?)";
            const stmtPenilaian = this.db.prepare(queryPenilaian);
            let turnamenId;
            let timId;
            const transaction = this.db.transaction((teams) => {
                const res = stmtTurnamen.run(nama, tipe)
                turnamenId = res.lastInsertRowid;
                for (const team of teams) {
                    const resTim = stmtTim.run(team.nama, res.lastInsertRowid, team.noc);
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