import { Request, Response } from "express"
import PenilaianService from "../service/PenilaianService";
import { validationResult } from "express-validator";

export default class PenilaianController {
    private service : PenilaianService;
    constructor(service : PenilaianService) {
        this.service = service;
    }

    async updatePenilaian(req : Request, res : Response) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errMessages = errors.array().map((error) => { return error.msg; });
            const response = {status: 201, success: false, message:"Gagal Update data", errors: errMessages};
            return res.status(response.status).json(response);
        }
        const body = req.body;
        const response = this.service.updatePenilaian(body)
        return res.status(response.status).json(response);
    }

    async getPenelitian(req : Request, res : Response) {
        const id = req.params.turnamenId
        const juriId = req.params.juriId
        const response = this.service.getPenilaian(id, juriId)
        return res.status(response.status).json(response);
    }

    async getPenelitianOnTim(req : Request, res : Response) {
        const id = req.params.turnamenId
        const juriId = req.params.juriId
        const timId = req.params.timId
        const response = this.service.getPenilaian(id, juriId, timId)
        return res.status(response.status).json(response);
    }

    async getAllPenelitianGroupedByTim(req : Request, res : Response) {
        const id = req.params.turnamenId
        const response = this.service.getAllPenilaian(id)
        return res.status(response.status).json(response);
    }

    async getAllPenelitianGroupedByJuri(req : Request, res : Response) {
        const id = req.params.turnamenId
        const response = this.service.getAllPenilaian(id, false)
        return res.status(response.status).json(response);
    }

    async updateDeduksi(req : Request, res : Response) {
        const body = req.body;
        const timId = req.params.timId
        const turnamenId = req.params.turnamenId
            // return res.status(200).json({
            //     ok: true,
            //     status: 200,
            //     data: body
            // })
        if (isNaN(Number(timId)) || isNaN(Number(turnamenId)) ) {
            return res.status(400).json({
                ok: false,
                status: 400,
                error: "Invalid timId or turnamenId"
            })
        }
        const response = this.service.updateDeduksi(body, Number(turnamenId), Number(timId))
        return res.status(response.status).json(response);
    }

    async updateKeterampilan(req : Request, res : Response) {
        const body = req.body;
        const timId = req.params.timId
        const turnamenId = req.params.turnamenId
        if (body.keterampilan === undefined) {
            return res.status(400).json({
                ok: false,
                status: 400,
                error: "Invalid JSON Field"
            })
        }
        if (isNaN(Number(timId)) || isNaN(Number(turnamenId)) ) {
            return res.status(400).json({
                ok: false,
                status: 400,
                error: "Invalid timId or turnamenId"
            })
        }
        const response = this.service.updateKeterampilan(Number(body.keterampilan), Number(turnamenId), Number(timId))
        return res.status(response.status).json(response);
    }
}
