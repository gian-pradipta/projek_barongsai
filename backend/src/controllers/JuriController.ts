import { Request, Response } from "express"
import JuriService from "../service/JuriService";

export default class JuriController {
    private service : JuriService;
    constructor(service : JuriService) {
        this.service = service;
    }

    async getAllJudges(req : Request, res : Response) {
        const response = this.service.getAllJudges()
        return res.status(response.status).json(response);
    }


    async getJudge(req : Request, res : Response) {
        const juriId = req.params.id
        const response = this.service.getJudge(juriId)
        return res.status(response.status).json(response)
    }
}
