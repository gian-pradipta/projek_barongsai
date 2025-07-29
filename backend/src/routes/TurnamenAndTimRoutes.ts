import { Router } from "express";
import TurnamenAndTimController from "../controllers/TurnamenAndTimController";

export default class TurnamenAndTimRoutes {
    private router : Router;
    private controller : TurnamenAndTimController;

    constructor(controller : TurnamenAndTimController) {
        this.router = Router();
        this.controller = controller;
    }

    public getRouter() {
        this.router.post("/", (req, res) => {this.controller.addTurnamenAndTeam(req, res)})
        this.router.post("/turnamen", (req, res) => {this.controller.prepareATurnamen(req, res)})
        this.router.get("/turnamen", (req, res) => {this.controller.getTurnamen(req, res)})
        this.router.post("/turnamen/status", (req, res) => {this.controller.setCurrentTurnamenStatus(req, res)})
        this.router.get("/turnamen/status", (req, res) => {this.controller.getCurrentTurnamenStatus(req, res)})
        this.router.get("/turnamen/:kejuaraan_id", (req, res) => {this.controller.getTurnamenInfo(req, res)})
        return this.router;
    }
}