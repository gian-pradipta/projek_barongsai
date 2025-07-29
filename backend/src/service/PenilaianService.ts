import PenilaianRepository from "../repositories/PenilaianRepository";
import {DefaultEventsMap, Server} from "socket.io"

export default class PenilaianService {
    private io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
    private repo : PenilaianRepository
    constructor(repo : PenilaianRepository, io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>) {
        this.repo = repo;
        this.io = io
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
                'status': 400,
                "error": result.error
            }
        }
    }

    updatePenilaian(formPenilaian : any) {
        const result = this.repo.updatePenilaian(formPenilaian)
        if (result.status) {
            this.io.emit("update:penilaian", JSON.stringify({msg: "Update a Penilaian, refresh"}))
            return {
                'ok': true,
                'status': 200,
            }
        } else {
            return {
                'ok': false,
                'status': 400,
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
        if (result.status && result.data) {
            type Penilaian = {
                "tim_id" : number,
                "juri_id": number
            }
            const data = result.data as Penilaian[]
            const grouped = data.reduce((acc: Record<number, Penilaian[]>, item) => {
                    if (!acc[item.tim_id]) {
                        acc[item.tim_id] = [];
                    }
                    acc[item.tim_id].push(item);
                    return acc;
                }, {});
            
            return {
                ok: true,
                status: 200,
                data: grouped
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

    getPenilaianOnTim(turnamenId : string, juriId : string, timId : string) {
        const tId = Number(turnamenId)
        const jId = Number(juriId)
        const teamId = Number(timId)
        if (isNaN(tId) || isNaN(jId)) {
            return {
                ok: false,
                status: 401,
                error: "Invalid ID"
            }
        }
        const result = this.repo.getPenilaianOnTim(tId, jId, teamId)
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