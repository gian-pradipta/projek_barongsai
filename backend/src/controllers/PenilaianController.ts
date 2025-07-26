import { Request, Response } from "express"
import PenilaianService from "../service/PenilaianService";
import { validationResult } from "express-validator";

export default class PenilaianController {
    private service : PenilaianService;
    constructor(service : PenilaianService) {
        this.service = service;
    }

    async addPenilaian(req : Request, res : Response) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errMessages = errors.array().map((error) => { return error.msg; });
            const response = {status: 201, success: false, message:"Gagal Insert data", errors: errMessages};
            return res.status(response.status).json(response);
        }
        const body = req.body;
        const response = this.service.addPenilaian(body)
        return res.status(response.status).json(response);
    }

    async getPenelitian(req : Request, res : Response) {
        const id = req.params.turnamenId
        const juriId = req.params.juriId
        const response = this.service.getPenilaian(id, juriId)
        return res.status(response.status).json(response);
    }

    async getAllPenelitian(req : Request, res : Response) {
        const id = req.params.turnamenId
        const response = this.service.getAllPenilaian(id)
        return res.status(response.status).json(response);
    }
}
