import { Database } from "better-sqlite3";

export default class JuriRepository {
    private db : Database;

    constructor(db : Database) {
        this.db = db;
    }

    getAllJudges() {
        const judges = this.db.prepare("SELECT * FROM juri").all();
        return judges;
    }

    getJudge(judgeId : number) {
        try {
            const judge = this.db.prepare(`SELECT * FROM juri WHERE id = ?`).get(judgeId);
            if (!judge) {
                return {
                    status: false,
                    error: "Juri Tidak Ada"
                } 
            }
            return {
                status: true,
                data: judge
            }
        } catch (error : any) {
            return {
                status: false,
                error: error.message
            } 
        }
    }
}