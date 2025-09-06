import { error } from "console";
import TurnamenAndTimRepository from "../repositories/TurnamenAndTimRepository";
import { DefaultEventsMap, Server } from "socket.io";

export default class TurnamenAndTimService {
    private io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
    private repo : TurnamenAndTimRepository
    private tims : number[] = []
    constructor(repo : TurnamenAndTimRepository, io : Server<DefaultEventsMap, DefaultEventsMap, any>) {
        this.io = io
        this.repo = repo
    }

    setCurrentTurnamenStatus(currTurnamenId : number, currTimId : number, startTime : number, title : string | null = null, sub_title : string | null = null) {
        const res = this.repo.setCurrStatus(currTurnamenId, currTimId, startTime, title, sub_title);
        if (res.error) {
            return {
                ok: false,
                status: 400,
                error: res.error
            }
        }
        this.io.emit("refresh:curr_turnamen_status", 
        JSON.stringify({
                curr_tim_id: currTimId,
                curr_turnamen_id: currTurnamenId,
        }))
        return {
            ok: true,
            status: 200,
            data: {
                curr_tim_id: currTimId,
                curr_turnamen_id: currTurnamenId,
            }
        }
    }

    deleteTurnamen(turnamenId : number) {
        const res = this.repo.deleteTurnamen(turnamenId);
        if (!res.status) return {
            ok: false,
            status: 404,
            error: res.error
        }
        return {
            ok: true,
            status: 200,
            data: res.data
        }
    }

    getCurrentTurnamenStatus() {
        const res = this.repo.getCurrStatus()
        if (res.data) {
            return {
                ok: true,
                status: 200,
                data: {
                    curr_tim_id: res.data.curr_tim_id,
                    curr_turnamen_id: res.data.curr_turnamen_id,
                    curr_turnamen_tipe: res.data.curr_turnamen_tipe,
                    start_time: res.data.start_time,
                    title: res.data.title,
                    sub_title: res.data.sub_title,
                    tims: res.data.tims
                }
            }
        }
        return {
            ok: false,
            status: 400,
            error: res.error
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
        tims : {
            nama: string,
            noc: string
        }[],
        tipe? : string
    }) {
        const res = this.repo.prepareATurnamen(JSONbody.nama, JSONbody.jumlah_juri, JSONbody.tims, JSONbody.tipe)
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