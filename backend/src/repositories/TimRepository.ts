import { Database } from "better-sqlite3";

export default class TimRepository {
    private db : Database;

    constructor(db : Database) {
        this.db = db;
    }

    addTim( name : string[], turnamenId : number) {
        try {
            const stmt = this.db.prepare(`
                INSERT INTO tim (nama, kejuaraan_id) VALUES (?, ?)
            `);
            const transaction = this.db.transaction((teams) => {
                for (const team of teams) {
                    stmt.run(team, turnamenId);
                }
            })
            transaction(name)
            return {
                status: true,
            };
        } catch (err : any) {
            console.log("Error", err.message)
            return {
                status: false,
                error: err.message
            }
        }
    }

}