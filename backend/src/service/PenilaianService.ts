import PenilaianRepository from "../repositories/PenilaianRepository";
import {DefaultEventsMap, Server} from "socket.io"
import { Deduksi, FormPatchPenilaian, FormPenilaian, Penilaian, ScoresPerTeam, ScoresPerTeamAndSummary} from "../types/PenilaianTypes";
import { addFloat, analyzeJudgeScores, divideFloat, round } from "./PenilaianServiceHelper"

const nilai = {
    HIJAU: 0.1,
    KUNING: 0.2,
    MERAH: 0.3,
    HITAM: 0.5,
};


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
            const newData : Penilaian[] = data.map((p : Penilaian) => {
                const deduksi = Number((p.hijau * nilai.HIJAU + p.kuning * nilai.KUNING + p.hitam * nilai.HITAM + p.merah * nilai.MERAH).toFixed(2));
                p.deduksi = deduksi
                const sum = addFloat(p.sopan_santun , p.judul_alur, p.ekspresi, p.musik, p.tradisional, p.komposisi, p.hasil_permainan, p.keterampilan, p.seragam, p.bentuk);
                const avg = divideFloat(sum , 10);
                const final_score = addFloat(sum, -1 * deduksi);
                return {
                    ...p, 
                    sum: sum,
                    average: avg,
                    final_score: final_score
                    };
                }
            )
            const by = byTim ? "tim_id" : "juri_id"
            const grouped = newData.reduce((acc: Record<number, Penilaian[]>, item) => {
                if (!acc[item[by]]) {
                    acc[item[by]] = [];
                }
                acc[item[by]].push(item);
                return acc;
            }, {});
            if (byTim) {
                const rawScoresPerTeam : ScoresPerTeam<Penilaian> = {}
                Object.keys(grouped).forEach(key => {
                    rawScoresPerTeam[Number(key)] = {penilaian: grouped[Number(key)]}
                })
                const gbt : ScoresPerTeamAndSummary<Penilaian> = analyzeJudgeScores(rawScoresPerTeam)
                return {
                    status: true,
                    data: gbt 
                }
            } else {
                return {status: true, data: grouped} 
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

    updateDeduksi(deduksi : Deduksi ,turnamenId : number, timId : number) {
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

    updateKeterampilan(keterampilan : number ,turnamenId : number, timId : number) {
        const res = this.repo.updateKeterampilan(keterampilan, turnamenId, timId)
        if (res.status) {
            this.io.emit("update:penilaian_keterampilan", JSON.stringify({msg: "Update a Penilaian, refresh"}))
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
        if (!groupedResult.status) {
            return {
                ok: false,
                status: 400,
                error: groupedResult.error
            }
        }
        if (byTim) {
            return {
                ok: true,
                status: 200,
                data: {"tim" : groupedResult.data}
            }
        }
        return {
            ok: true,
            status: 200,
            data: {"juri" : groupedResult.data}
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
            const newResult = data.map((p : Penilaian) => {
                const deduksi = p.hijau * nilai.HIJAU + p.kuning * nilai.KUNING + p.hitam * nilai.HITAM + p.merah * nilai.MERAH
                p.deduksi = deduksi
                const sum = p.sopan_santun + p.judul_alur + p.ekspresi + p.musik + p.tradisional + p.komposisi + p.hasil_permainan + p.keterampilan + p.seragam + p.bentuk
                const avg = sum / 10;
                const final_score = sum - deduksi
                return {
                    ...p, 
                    sum: sum,
                    average: avg,
                    final_score: final_score
                    };
                }
            )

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

    patchPenilaian(formPenilaian : FormPatchPenilaian) {
        const res = this.repo.patchPenilaian(formPenilaian);
        if (res.status) {
            return {
                ok: true,
                status: 200,
                data: res.data
            }
        }
        return {
            ok: false,
            status: 400,
            error: res.error
        }
    }
}