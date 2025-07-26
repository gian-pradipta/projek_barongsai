import { Database } from "better-sqlite3";

export default class TurnamenRepository {
    private db : Database;

    constructor(db : Database) {
        this.db = db;
    }

    addTournament(nama : string) {
        try {
            const stmt = this.db.prepare(`
                INSERT INTO kejuaraan (nama) VALUES (?)
            `);
            const res = stmt.run(nama)
            if (res.changes <= 0) {
                return {lastID:-1, status: false};
            }
            return {lastID : Number(res.lastInsertRowid), status: true};
        } catch (err : any) {
            return {lastID:-1, status: false, error: err.message};
        }
    }

}