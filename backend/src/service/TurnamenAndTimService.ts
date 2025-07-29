import TurnamenAndTimRepository from "../repositories/TurnamenAndTimRepository";
import { DefaultEventsMap, Server } from "socket.io";

export default class TurnamenAndTimService {
    private io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
    private repo : TurnamenAndTimRepository
    private currTurnamenId : number = 0;
    private currTimId : number = 0

    constructor(repo : TurnamenAndTimRepository, io : Server<DefaultEventsMap, DefaultEventsMap, any>) {
        this.io = io
        this.repo = repo
    }

    setCurrentTurnamenStatus(currTurnamenId : number, currTimId : number) {
        this.currTimId = currTimId
        this.currTurnamenId = currTurnamenId
        this.io.emit("refresh:curr_turnamen_status", 
        JSON.stringify({
                curr_tim_id: currTimId,
                curr_turnamen_id: currTurnamenId
        }))
        return {
            ok: true,
            status: 200,
            data: {
                curr_tim_id: currTimId,
                curr_turnamen_id: currTurnamenId
            }
        }
    }

    getCurrentTurnamenStatus() {
        if (this.currTurnamenId == 0 || this.currTimId == 0) {
            return {
                ok: false,
                status: 400,
                error: "Current Status has not been initiated yet"
            }
        }
        return {
            ok: true,
            status: 200,
            data: {
                curr_tim_id: this.currTimId,
                curr_turnamen_id: this.currTurnamenId 
            }
        }
    }

    getTurnamenInfo(kejuaraan_id : any) {
        if (isNaN(Number(kejuaraan_id))) {
            return {
                ok: false,
                status: 401,
                error: "Invalid kejuaraan ID"
            }
        }
        const result = this.repo.getTurnamenInfo(kejuaraan_id)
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
            data: result.body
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

    prepareATurnamen(JSONbody : {
        nama : string,
        jumlah_juri: number,
        tims : string[]
    }) {
        const res = this.repo.prepareATurnamen(JSONbody.nama, JSONbody.jumlah_juri, JSONbody.tims)
        if (res.status) {
            return {
                ok : true,
                status: 200,
                insertedTurnamenId: res.insertedTournamentId,
            }
        }
        return {
            ok : false,
            status: 400,
            error: res.error
        }
    }
}