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
}