import PenilaianRepository from "../repositories/PenilaianRepository";

export default class PenilaianService {
    private repo : PenilaianRepository
    constructor(repo : PenilaianRepository) {
        this.repo = repo;
    }

    addPenilaian(formPenilaian : any) {
        const result = this.repo.addPenilaian(formPenilaian)
        if (result) {
            return {
                'ok': true,
                'status': 200,
                'body': formPenilaian
            }
        } else {
            return {
                'ok': false,
                'status': 201,
            }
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