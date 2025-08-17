import { IPenilaianService } from "../interfaces/IPenilaianService";
import TurnamenAndTimRepository from "../repositories/TurnamenAndTimRepository";

export default class PenilaianServiceContext {

    constructor(private turnamenRepo : TurnamenAndTimRepository ,private naga : IPenilaianService, private normal : IPenilaianService) {}

    getStrategy(turnamenId : number) {
        const res = this.turnamenRepo.getTurnamenInfo(turnamenId);
        if (res.status) {
            const type = res.body?.k_tipe;
            if (type == 'normal') return this.normal;
            return this.naga;
        }
        return this.normal;
    }
}