import { Router } from "express";
import JuriController from "../controllers/JuriController";

export default class JuriRoutes {
    private router : Router;
    private controller : JuriController;

    constructor(controller : JuriController) {
        this.router = Router();
        this.controller = controller;
    }

    public getRouter() {
        this.router.get("/", (req, res) => {this.controller.getAllJudges(req, res)})
        this.router.get("/:id", (req, res) => {this.controller.getJudge(req, res)})
        return this.router;
    }
}