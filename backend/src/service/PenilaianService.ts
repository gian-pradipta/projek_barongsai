import { error, group } from "console";
import PenilaianRepository from "../repositories/PenilaianRepository";
import {DefaultEventsMap, Server} from "socket.io"
import { Penilaian } from "../types/PenilaianTypes";

export default class PenilaianService {
    private io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>
    private repo : PenilaianRepository
    constructor(repo : PenilaianRepository, io : Server<DefaultEventsMap, DefaultEventsMap, DefaultEventsMap, any>) {
        this.repo = repo;
        this.io = io
    }

    private getPenilaianGrouped(turnamenId : number, byTim : boolean = true) {
        const result = this.repo.getPenilaian(turnamenId)
        if (result.data) {
            const data = result.data as Penilaian[]
            const newData : Penilaian[] = data.map((p : Penilaian) => ({
                ...p, 
                sum: p.sopan_santun + p.judul_alur + p.ekspresi + p.musik + p.tradisional + p.komposisi + p.hasil_permainan + p.keterampilan + p.seragam - Math.abs(p.deduksi)
            }))
            const by = byTim ? "tim_id" : "juri_id"
            const grouped = newData.reduce((acc: Record<number, Penilaian[]>, item) => {
                if (!acc[item[by]]) {
                    acc[item[by]] = [];
                }
                acc[item[by]].push(item);
                return acc;
            }, {});
            return {
                status: true,
                data: grouped
            }
        }
        return {status: false, error: result.error}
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

    updateDeduksi(deduksi : number ,turnamenId : number, timId : number) {
        const res = this.repo.updateDeduksi(deduksi, turnamenId, timId)
        if (res.status) {
            this.io.emit("update:penilaian_deduksi", JSON.stringify({msg: "Update a Penilaian, refresh"}))
            return {
                'ok': true,
                'status': 200,
            }
        }
        return {
            'ok': false,
            'status': 400,
            "error": res.error
        }
    }

    getAllPenilaian(turnamenId : string, byTim: boolean = true) {
        const tId = Number(turnamenId)
        if (isNaN(tId)) {
            return {
                ok: false,
                status: 400,
                error: "Invalid ID"
            }
        }
        const groupedResult = this.getPenilaianGrouped(Number(turnamenId), byTim)
        if (groupedResult.data) {
            const data = groupedResult.data
            const newResult : {[key : number] : {penilaian: Penilaian[], total_judges_scores: number}} = {}
            for (const key in data) {
                let sumOfJudgesScores = 0
                data[key].map((p) => {
                    sumOfJudgesScores += p.sum ?? 0
                })
                newResult[Number(key)] = {penilaian: data[key], total_judges_scores: sumOfJudgesScores}
            }
            if (byTim) {
                return {
                    ok: true,
                    status: 200,
                    data: {"tim" : newResult}
                }
            }
            return {
                ok: true,
                status: 200,
                data: {"juri" : newResult}
            }
        }
        return {
            ok: false,
            status: 400,
            error: groupedResult.error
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
        const result = this.repo.getPenilaian(tId, jId, teamId)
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

    getPenilaian(turnamenId: string, juriId?: string, timId?: string) {
        const tId = Number(turnamenId);
        const jId = juriId !== undefined ? Number(juriId) : undefined;
        const teamId = timId !== undefined ? Number(timId) : undefined;

        if (isNaN(tId)) {
            return {
                ok: false,
                status: 401,
                error: "Invalid turnamenId"
            };
        }
        if (juriId !== undefined && isNaN(jId!)) {
            return {
                ok: false,
                status: 401,
                error: "Invalid juriId"
            };
        }
        if (timId !== undefined && isNaN(teamId!)) {
            return {
                ok: false,
                status: 401,
                error: "Invalid timId"
            };
        }
        const result = this.repo.getPenilaian(tId, jId, teamId);
        if (result.data) {
            const data = result.data as Penilaian[]
            const newResult : Penilaian[] = data.map((p : Penilaian) => ({
                ...p, 
                sum: p.sopan_santun + p.judul_alur + p.ekspresi + p.musik + p.tradisional + p.komposisi + p.hasil_permainan + p.keterampilan + p.seragam - Math.abs(p.deduksi)
            }))
            return {
                ok: true,
                status: 200,
                data: newResult
            };
        }
        return {
            ok: false,
            status: 401,
            error: result.error
        };
    }

}