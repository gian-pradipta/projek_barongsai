
export type PrepareTurnamenForm = {
    nama : string,
    jumlahJuri: number, 
    tims: {
        nama: string,
        noc: string
    }[],
    tipe : "normal" | "naga",
};

export type PatchTurnamenForm = Partial<PrepareTurnamenForm>;
