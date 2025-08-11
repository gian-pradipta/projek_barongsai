import { HTTPResponse } from "../types/General";
import { IFormPenilaian } from "../types/PenilaianTypes";

export interface IPenilaianService {
    updatePenilaian(formPenilaian : IFormPenilaian) : HTTPResponse;
    getAllPenilaian(turnamenId : string, byTim: boolean) : HTTPResponse;
    getPenilaian(turnamenId: string, juriId?: string, timId?: string) : HTTPResponse;
    patchPenilaian(formPenilaian : IFormPenilaian) : HTTPResponse;
}