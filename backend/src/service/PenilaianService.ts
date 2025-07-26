import PenilaianRepository from "../repositories/PenilaianRepository";

export default class PenilaianService {
    private repo : PenilaianRepository
    constructor(repo : PenilaianRepository) {
        this.repo = repo;
    }

    addPenilaian(formPenilaian : any) {
        const result = this.repo.addPenilaian(formPenilaian)
        if (result.status) {
            return {
                'ok': true,
                'status': 200,
            }
        } else {
            return {
                'ok': false,
                'status': 409,
                "error": result.error
            }
        }
    }

    getAllPenilaian(turnamenId : string) {
        const tId = Number(turnamenId)
        if (isNaN(tId)) {
            return {
                ok: false,
                status: 400,
                error: "Invalid ID"
            }
        }
        const result = this.repo.getAllPenilaian(tId)
        if (result.status) {
            return {
                ok: true,
                status: 200,
                data: result.data
            }
        }
        return {
            ok: false,
            status: 400,
            error: result.error
        }
    }

    getPenilaian(turnamenId : string, juriId : string) {
        const tId = Number(turnamenId)
        const jId = Number(juriId)
        if (isNaN(tId) || isNaN(jId)) {
            return {
                ok: false,
                status: 401,
                error: "Invalid ID"
            }
        }
        const result = this.repo.getPenilaian(tId, jId)
        if (result.status) {
            return {
                ok: true,
                status: 200,
                data: result.data
            }
        }
        return {
            ok: false,
            status: 401,
            error: result.error
        }
    }
}