import { Request, Response } from "express"
import { validationResult } from "express-validator";
import { IFormPenilaian } from "../types/PenilaianTypes";
import { IPenilaianService } from "../interfaces/IPenilaianService";
import PenilaianServiceContext from "../service/PenilaianServiceContext";

export default class PenilaianController {
    constructor(private context : PenilaianServiceContext) {}

    async updatePenilaian(req : Request, res : Response) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errMessages = errors.array().map((error) => { return error.msg; });
            const response = {status: 201, success: false, message:"Gagal Update data", errors: errMessages};
            return res.status(response.status).json(response);
        }
        const body = req.body;
        const service = this.context.getStrategy(body.kejuaraan_id);
        const response = service.updatePenilaian(body)
        return res.status(response.status).json(response);
    }

    async getPenelitian(req : Request, res : Response) {
        const id = req.params.turnamenId
        const juriId = req.params.juriId
        const service = this.context.getStrategy(Number(id));
        const response = service.getPenilaian(id, juriId)
        return res.status(response.status).json(response);
    }

    async getPenelitianOnTim(req : Request, res : Response) {
        const id = req.params.turnamenId
        const juriId = req.params.juriId
        const timId = req.params.timId
        const service = this.context.getStrategy(Number(id));
        const response = service.getPenilaian(id, juriId, timId)
        return res.status(response.status).json(response);
    }

    async getAllPenelitianGroupedByTim(req : Request, res : Response) {
        const id = req.params.turnamenId
        const service = this.context.getStrategy(Number(id));
        const response = service.getAllPenilaian(id, true)
        return res.status(response.status).json(response);
    }

    async getAllPenelitianGroupedByJuri(req : Request, res : Response) {
        const id = req.params.turnamenId
        const service = this.context.getStrategy(Number(id));
        const response = service.getAllPenilaian(id, false)
        return res.status(response.status).json(response);
    }

    async patchPenilaian(req : Request, res : Response) {
        const body = req.body;
        const timId = req.params.timId;
        const turnamenId = req.params.turnamenId;
        const juriId = req.params.juriId;
        const jsonBody = body as IFormPenilaian;
        if (!isNaN(Number(turnamenId))) {
            jsonBody.kejuaraan_id = Number(turnamenId);
        }
        if (!isNaN(Number(timId))) {
            jsonBody.tim_id = Number(timId);
        }
        if (!isNaN(Number(juriId))) {
            jsonBody.juri_id = Number(juriId);
        }
        console.log(jsonBody);
        const service = this.context.getStrategy(Number(turnamenId));
        const response = service.patchPenilaian(jsonBody)
        return res.status(response.status).json(response);
    }
}
