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
        this.router.get("/turnamen/:turnamenId/tim", async (req, res) => {this.controller.getAllPenelitianGroupedByTim(req, res)})
        this.router.get("/turnamen/:turnamenId/juri", async (req, res) => {this.controller.getAllPenelitianGroupedByJuri(req, res)})
        this.router.get("/turnamen/:turnamenId/juri/:juriId", async (req, res) => {this.controller.getPenelitian(req, res)})
        this.router.get("/turnamen/:turnamenId/tim/:timId", async (req, res) => {this.controller.getPenelitianOnTim(req, res)})
        this.router.get("/turnamen/:turnamenId/tim/:timId/juri/:juriId", async (req, res) => {this.controller.getPenelitianOnTim(req, res)})
        // UPDATE
        this.router.put("/", (req, res) => {this.controller.updatePenilaian(req, res)})
        this.router.patch("/turnamen/:turnamenId/", async (req, res) => {this.controller.patchPenilaian(req, res)})
        this.router.patch("/turnamen/:turnamenId/tim/:timId/", async (req, res) => {this.controller.patchPenilaian(req, res)})
        this.router.patch("/turnamen/:turnamenId/tim/:timId/juri/:juriId", async (req, res) => {this.controller.patchPenilaian(req, res)})
        return this.router;
    }
}