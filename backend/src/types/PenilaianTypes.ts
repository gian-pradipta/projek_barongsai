export type Deduksi = {
  hijau: number,
  kuning: number,
  hitam: number,
  merah: number,
}

export interface IPenilaian extends Deduksi {
  "deduksi":number ,
  "tim_id" : number;
  "juri_id": number;
  "sum"? : number,
  "average"? : number,
  "final_score"? : number,
  "noc"?: string,
}

export interface IFormPenilaian {
  kejuaraan_id : number,
  tim_id : number,
  juri_id? : number,
}

interface PenilaianContent {
  "sopan_santun": number,
  "judul_alur": number,
  "bentuk": number,
  "ekspresi": number,
  "musik": number,
  "tradisional": number,
  "komposisi": number,
  "hasil_permainan": number,
  "keterampilan": number,
  "seragam": number,
  "time": number,
}

interface PenilaianNagaContent {
  "pache" : number,
  "youlong" : number,
  "chuanten" : number,
  "fanguen" : number,
  "zutuzaoxing" : number,
  "semangat" : number,
  "peralatan" : number,
  "keserasian" : number,
  "tingkat_kesulitan" : number,
  "time" : number,
}

export interface Penilaian extends PenilaianContent,IPenilaian {}
export interface PenilaianNaga extends PenilaianNagaContent,IPenilaian {}
export interface FormPenilaian extends IFormPenilaian, PenilaianContent {}
export interface FormPenilaianNaga extends IFormPenilaian, PenilaianNagaContent {}
export interface FormPatchPenilaianNaga extends IFormPenilaian, Partial<PenilaianNagaContent> {};

export type TeamScoreSummary = {
  total_judges_scores: number;
  avg_judge_scores: number;
  array_of_scores: number[];
  average_middle_three: number;
  rank? : number;
};

export type ScoresPerTeam<T extends IPenilaian> = {
    [tim_id: number]: {
      penilaian: T[];
    };
}

export type ScoresPerTeamAndSummary<T extends IPenilaian> = {
    [tim_id: number]: {
      penilaian: T[];
    } & TeamScoreSummary;
};
