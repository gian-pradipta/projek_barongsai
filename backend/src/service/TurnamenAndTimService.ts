import { error } from "console";
import TimRepository from "../repositories/TimRepository";
import TurnamenAndTimRepository from "../repositories/TurnamenAndTimRepository";
import TurnamenRepository from "../repositories/TurnamenRepository";

export default class TurnamenAndTimService {
    private repo : TurnamenAndTimRepository
    constructor(repo : TurnamenAndTimRepository) {
        this.repo = repo
    }

    getTim(kejuaraan_id : any) {
        if (isNaN(Number(kejuaraan_id))) {
            return {
                ok: false,
                status: 401,
                error: "Invalid kejuaraan ID"
            }
        }
        const result = this.repo.getTim(kejuaraan_id)
        if (!result.status) {
            return {
                ok : false,
                status: 401,
                error: result.error
            }
        }
        return {
            ok: true,
            status: 200,
            body: result.body
        }
    }

    addTurnamenAndTeam(JSONbody : {
        nama_turnamen : string,
        tim : string[]
    }) {
        const result = this.repo.addTournamentAndTim(JSONbody.nama_turnamen, JSONbody.tim)
        if (!result.status) {
            return {
                ok: false,
                status: 401,
                error: result.error
            }
        }
        return {
            ok: true,
            status: 200,
            inserted_turnamen_id: result.insertedTournamentId
        }
    }

    getTurnamen() {
        const result = this.repo.getTurnamen()
        if (!result.status) {
            return {
                ok: false,
                status: 401,
                error: result.error
            }
        }
        return {
            ok: true,
            status: 200,
            data: result.data
        }
    }
}