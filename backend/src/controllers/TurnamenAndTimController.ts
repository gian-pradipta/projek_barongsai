import { Request, Response } from "express"
import TurnamenAndTimService from "../service/TurnamenAndTimService";
import { validationResult } from "express-validator";

export default class TurnamenAndTimController {
    private service : TurnamenAndTimService;
    constructor(service : TurnamenAndTimService) {
        this.service = service;
    }

    async addTurnamenAndTeam(req : Request, res : Response) {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            const errMessages = errors.array().map((error) => { return error.msg; });
            const response = {status: 201, success: false, message:"Gagal Insert data", errors: errMessages};
            return res.status(response.status).json(response);
        }
        const body = req.body;
        console.log(body)
        const response = this.service.addTurnamenAndTeam(body)
        return res.status(response.status).json(response);
    }

    async getTim(req : Request, res : Response) {
        const id = req.params.kejuaraan_id
        const response = this.service.getTim(id)
        return res.status(response.status).json(response);
    }

    async getTurnamen(req : Request, res : Response) {
        const response = this.service.getTurnamen()
        return res.status(response.status).json(response);
    }
}
