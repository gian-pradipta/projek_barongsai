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
        this.router.get("/turnamen", (req, res) => {this.controller.getTurnamen(req, res)})
        this.router.get("/:kejuaraan_id", (req, res) => {this.controller.getTim(req, res)})
        return this.router;
    }
}