import { Request, Response } from "express"
import TurnamenAndTimService from "../service/TurnamenAndTimService";
import { validationResult } from "express-validator";
import { z } from "zod"

export default class TurnamenAndTimController {
    private service : TurnamenAndTimService;
    private prepareATurnamenSchema = z.object({
        nama: z.string(),
        jumlah_juri: z.number(),
        tims: z.array(z.object({
            nama: z.string(),
            noc: z.string()
        })),
        tipe: z.string().optional()
    })

    private setCurrentTurnamentStatusSchema = z.object({
        curr_tim_id: z.number(),
        curr_turnamen_id: z.number(),
        tims: z.array(z.number()).optional(),
        start_time: z.number(),
        title: z.string().nullable().optional(),
        sub_title: z.string().nullable().optional(),
    })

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

    async getTurnamenInfo(req : Request, res : Response) {
        const id = req.params.kejuaraan_id
        const response = this.service.getTurnamenInfo(id)
        return res.status(response.status).json(response);
    }

    async getTurnamen(req : Request, res : Response) {
        const response = this.service.getTurnamen()
        return res.status(response.status).json(response);
    }

    async prepareATurnamen(req : Request, res : Response) {
        const parseResult = this.prepareATurnamenSchema.safeParse(req.body);
        if (!parseResult.success) {
            return res.status(400).json({
                status: false,
                error: z.treeifyError(parseResult.error).properties
            });
        } 
        const response = this.service.prepareATurnamen(parseResult.data)
        return res.status(response.status).json(response)
    }


    async setCurrentTurnamenStatus(req : Request, res : Response) {
        const parseResult = this.setCurrentTurnamentStatusSchema.safeParse(req.body)
        if (!parseResult.success) {
            return res.status(400).json({
                status: false,
                error: z.treeifyError(parseResult.error).properties
            });
        }
        const title = parseResult.data.title ?? null;
        const sub_title = parseResult.data.title ?? null;
        const response = this.service.setCurrentTurnamenStatus(parseResult.data.curr_turnamen_id as number, parseResult.data.curr_tim_id as number, parseResult.data.start_time as number, title, sub_title);
        return res.status(response.status).json(response)
    }

    async getCurrentTurnamenStatus(req: Request, res : Response) {
        const response = this.service.getCurrentTurnamenStatus()
        return res.status(response.status).json(response)
    }
}
