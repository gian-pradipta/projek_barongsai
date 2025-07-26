import JuriRepository from "../repositories/JuriRepository";

export default class JuriService {
    private repo : JuriRepository 
    constructor(repo : JuriRepository) {
        this.repo = repo;
    }

    getAllJudges() {
        const result = this.repo.getAllJudges();
        if (result) {
            return {
                "ok": true,
                "status": 200,
                "judges": result
            } 
        } else {
            return {
                "ok": false,
                "status": 404,
                "judges": result
            }
        }
    }

    getJudge(juriId : string) {
        const id = Number(juriId)
        if (isNaN(id)) {
            return {
                ok: false,
                status: 201,
                error: "Invalid Juri ID"
            }
        }
        const result = this.repo.getJudge(id)
        if (result.status) {
            return {
                ok: true,
                status: 200,
                data: result.data
            }
        }
        return {
            ok: false,
            status: 201,
            error: result.error
        }
    }

}