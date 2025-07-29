import { Router } from "express";
import PenilaianController from "../controllers/PenilaianController";

export default class PenilaianRoutes {
    private router : Router;
    private controller : PenilaianController;

    constructor(controller : PenilaianController) {
        this.router = Router();
        this.controller = controller;
    }

    public getRouter() {
        this.router.get("/", async (req, res) => {res.send("Hello")})
        this.router.get("/turnamen/:turnamenId/juri/:juriId", async (req, res) => {this.controller.getPenelitian(req, res)})
        this.router.get("/turnamen/:turnamenId/juri/:juriId/tim/:timId", async (req, res) => {this.controller.getPenelitianOnTim(req, res)})
        this.router.get("/turnamen/:turnamenId", async (req, res) => {this.controller.getAllPenelitian(req, res)})
        this.router.post("/", (req, res) => {this.controller.addPenilaian(req, res)})
        this.router.put("/", (req, res) => {this.controller.updatePenilaian(req, res)})
        return this.router;
    }
}